
$reportPath = "test-results/e2e-results.xml"

if (-not (Test-Path $reportPath)) {
    throw "JUnit XML report was not found: $reportPath"
}

[xml]$report = Get-Content -LiteralPath $reportPath -Raw
$root = $report.DocumentElement

$total = [int]$root.GetAttribute("tests")
$failures = [int]$root.GetAttribute("failures")
$skipped = [int]$root.GetAttribute("skipped")
$errors = [int]$root.GetAttribute("errors")

$passed = $total - $failures - $skipped - $errors
$failed = $failures + $errors

$status = "PASSED"

if ($failed -gt 0) {
    $status = "FAILED"
}

$lines = @(
    "Playwright Regression Execution"
    "Status: $status"
    "Total Tests: $total"
    "Passed: $passed"
    "Failed: $failed"
    "Skipped: $skipped"
    "Automation Tool: Playwright"
    "Browser: Chrome"
    "CI/CD: Jenkins"
    "Jenkins Job: $env:JOB_NAME"
    "Jenkins Build: $env:BUILD_NUMBER"
    "Jenkins Build URL: $env:BUILD_URL"
)

$content = @()

foreach ($line in $lines) {
    $content += @{
        type = "paragraph"
        content = @(
            @{
                type = "text"
                text = $line
            }
        )
    }
}

$comment = @{
    body = @{
        type = "doc"
        version = 1
        content = $content
    }
}

$json = $comment | ConvertTo-Json -Depth 10

$jsonPath = "jira-comment.json"
$encoding = New-Object System.Text.UTF8Encoding($false)

[System.IO.File]::WriteAllText(
    (Join-Path (Get-Location) $jsonPath),
    $json,
    $encoding
)

Write-Host "Jira comment generated successfully."
Write-Host "Execution Status: $status"
Write-Host "Total: $total | Passed: $passed | Failed: $failed | Skipped: $skipped"

# Generate Jenkins build description
$buildDescription = "Playwright: $status | Total: $total | Passed: $passed | Failed: $failed | Skipped: $skipped"

[System.IO.File]::WriteAllText(
    "jenkins-build-description.txt",
    $buildDescription,
    (New-Object System.Text.UTF8Encoding($false))
)

Write-Host "Jenkins build description generated successfully."
