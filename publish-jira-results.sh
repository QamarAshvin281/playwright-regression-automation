
#!/bin/bash

set -e

REPORT_PATH="test-results/e2e-results.xml"

# Check whether JUnit report exists
if [ ! -f "$REPORT_PATH" ]; then
    echo "JUnit XML report was not found: $REPORT_PATH"
    exit 1
fi

# Read test results from JUnit XML
TOTAL=$(grep -oP 'tests="\K[0-9]+' "$REPORT_PATH" | head -1)
FAILURES=$(grep -oP 'failures="\K[0-9]+' "$REPORT_PATH" | head -1)
SKIPPED=$(grep -oP 'skipped="\K[0-9]+' "$REPORT_PATH" | head -1)
ERRORS=$(grep -oP 'errors="\K[0-9]+' "$REPORT_PATH" | head -1)

TOTAL=${TOTAL:-0}
FAILURES=${FAILURES:-0}
SKIPPED=${SKIPPED:-0}
ERRORS=${ERRORS:-0}

PASSED=$((TOTAL - FAILURES - SKIPPED - ERRORS))
FAILED=$((FAILURES + ERRORS))

STATUS="PASSED"

if [ "$FAILED" -gt 0 ]; then
    STATUS="FAILED"
fi

# Generate Jira comment JSON
export STATUS TOTAL PASSED FAILED SKIPPED

python3 <<'PY'
import json
import os

lines = [
    "Playwright Regression Execution",
    f"Status: {os.environ['STATUS']}",
    f"Total Tests: {os.environ['TOTAL']}",
    f"Passed: {os.environ['PASSED']}",
    f"Failed: {os.environ['FAILED']}",
    f"Skipped: {os.environ['SKIPPED']}",
    "Automation Tool: Playwright",
    "Browser: Chromium",
    "CI/CD: Jenkins",
    f"Jenkins Job: {os.environ.get('JOB_NAME', '')}",
    f"Jenkins Build: {os.environ.get('BUILD_NUMBER', '')}",
    f"Jenkins Build URL: {os.environ.get('BUILD_URL', '')}"
]

content = []

for line in lines:
    content.append({
        "type": "paragraph",
        "content": [
            {
                "type": "text",
                "text": line
            }
        ]
    })

comment = {
    "body": {
        "type": "doc",
        "version": 1,
        "content": content
    }
}

with open("jira-comment.json", "w", encoding="utf-8") as file:
    json.dump(comment, file, ensure_ascii=False, indent=2)

description = (
    f"Playwright: {os.environ['STATUS']} | "
    f"Total: {os.environ['TOTAL']} | "
    f"Passed: {os.environ['PASSED']} | "
    f"Failed: {os.environ['FAILED']} | "
    f"Skipped: {os.environ['SKIPPED']}"
)

with open("jenkins-build-description.txt", "w", encoding="utf-8") as file:
    file.write(description)

print("Jira comment generated successfully.")
print(f"Execution Status: {os.environ['STATUS']}")
print(
    f"Total: {os.environ['TOTAL']} | "
    f"Passed: {os.environ['PASSED']} | "
    f"Failed: {os.environ['FAILED']} | "
    f"Skipped: {os.environ['SKIPPED']}"
)
print("Jenkins build description generated successfully.")
PY
