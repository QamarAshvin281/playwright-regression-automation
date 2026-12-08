
pipeline {
    agent any

    options {
        disableConcurrentBuilds()
    }

    stages {
        stage('Verify Environment') {
            steps {
                bat 'git --version'
                bat 'node -v'
                bat 'npm -v'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Run Playwright Regression') {
            steps {
                bat 'npx playwright test tests/regression/regression.spec.ts'
            }
        }
    }

    post {
        always {
            // 1. Publish JUnit test results
            junit(
                allowEmptyResults: true,
                testResults: 'test-results/e2e-results.xml'
            )

            // 2. Publish Playwright HTML report
            publishHTML(target: [
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright HTML Report',
                keepAll: true,
                alwaysLinkToLastBuild: true,
                allowMissing: true
            ])

            // 3. Publish execution summary to Jira
            script {
                if (fileExists('test-results/e2e-results.xml')) {

                    withCredentials([
                        usernamePassword(
                            credentialsId: 'jira-cloud-api',
                            usernameVariable: 'JIRA_EMAIL',
                            passwordVariable: 'JIRA_TOKEN'
                        )
                    ]) {
                        bat '''
                            powershell.exe -NoProfile -ExecutionPolicy Bypass -File publish-jira-results.ps1

                            curl.exe --silent --show-error --fail ^
                            --user "%JIRA_EMAIL%:%JIRA_TOKEN%" ^
                            --request POST ^
                            --header "Accept: application/json" ^
                            --header "Content-Type: application/json" ^
                            --data-binary "@jira-comment.json" ^
                            "https://myrekatech.atlassian.net/rest/api/3/issue/PRW-1/comment"
                        '''
                    }

                    // 4. Update Jenkins build description
                    if (fileExists('jenkins-build-description.txt')) {
                        currentBuild.description =
                            readFile('jenkins-build-description.txt').trim()
                    }

                } else {
                    echo 'JUnit report not found. Skipping Jira result publishing.'
                }
            }
        }
    }
}
