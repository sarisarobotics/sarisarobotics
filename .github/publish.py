"""Publish only the tracked source from the checked-out production branch."""
import base64
import hashlib
import os
from pathlib import Path
import time
import urllib.request

import boto3

api = boto3.client("amplifygen3", region_name="ap-south-1")
source = (Path(os.environ["RUNNER_TEMP"]) / "site.zip").read_bytes()
digest = base64.b64encode(hashlib.sha256(source).digest()).decode()
upload = api.create_source_upload(ZipUpload={"Digest": digest})
request = urllib.request.Request(
    upload["ZipUpload"]["UploadUrl"], source,
    headers={"Content-Type": "application/zip", "x-amz-checksum-sha256": digest},
    method="PUT",
)
with urllib.request.urlopen(request, timeout=90) as response:
    if response.status != 200:
        raise RuntimeError("Source upload failed")
target = dict(AppName="sarisarobotics", EnvironmentName="production")
deployment = api.create_deployment(
    **target,
    Description="GitHub " + os.environ["GITHUB_SHA"],
    SourceConfig={"ManualUploadSource": {
        "SourceUploadId": upload["SourceUploadId"], "SourceType": "SOURCE_CODE"
    }},
)
for _ in range(100):
    result = api.get_deployment(**target, DeploymentId=deployment["DeploymentId"])
    print(result["DeploymentId"], result["Status"], flush=True)
    if result["Status"] == "SUCCEEDED":
        break
    if result["Status"] not in {"QUEUED", "IN_PROGRESS", "PENDING"}:
        raise RuntimeError(result.get("StatusReason", "Deployment failed"))
    time.sleep(10)
else:
    raise TimeoutError("Check Amplify deployment status")
