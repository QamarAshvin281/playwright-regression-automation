
pipeline {
    agent any

    options {
        disableConcurrentBuilds()
    }

    tools {
        nodejs 'NodeJS-24'
    }

    environment {
        CI = 'true'
    }

    stages {

        stage('Verify Environment') {
            steps {
                echo 'Checking Jenkins environment...'

                sh '''
                    echo "Git version:"
                    git --version

                    echo "Node.js version:"
                    node --version

                    echo "NPM version:"
                    npm --version

                    echo "Python version:"
                    python3 --version
                '''
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing project dependencies...'

                sh 'npm ci'
            }
        }

        stage('Verify Playwright') {
            steps {
                echo 'Checking Playwright installation...'

                sh '''
                    npx playwright --version
                    npm list @playwright/test
                '''
            }
        }

        stage('Install Chromium') {
            steps {
                echo 'Installing Playwright Chromium browser...'

                sh 'npx playwright install chromium'
            }
        }

        stage('Test Chromium Launch') {
            steps {
                echo 'Testing Chromium browser launch...'

                sh '''
                    node -e "
                    const { chromium } = require('playwright');

                    (async () => {
                        const browser = await chromium.launch({
                            headless: true
                        });

                        console.log('Chromium launched successfully!');

                        await browser.close();
                    })().catch(error => {
                        console.error(error);
                        process.exit(1);
                    });
                    "
                '''
            }
        }

        stage('Run Playwright Regression') {
            steps {
                catchError(
                    buildResult: 'FAILURE',
                    stageResult: 'FAILURE'
                ) {
                    echo 'Running Playwright regression tests...'

                    sh '''
                        npx playwright test tests/regression/regression.spec.ts
                    '''
                }
            }
        }

        stage('Generate Jira Results') {
            steps {
                echo 'Generating Playwright results for Jira...'

                sh '''
                    chmod +x publish-jira-results.sh
                    ./publish-jira-results.sh
                '''
            }
        }

        stage('Check Jira Access') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'jira-cloud-api',
                        usernameVariable: 'JIRA_USER',
                        passwordVariable: 'JIRA_TOKEN'
                    )
                ]) {
                    sh '''
                        echo "======================================"
                        echo "Checking Jira account identity"
                        echo "======================================"

                        HTTP_STATUS=$(curl --silent --show-error \
                            --user "$JIRA_USER:$JIRA_TOKEN" \
                            --header "Accept: application/json" \
                            --output jira-identity-response.json \
                            --write-out "%{http_code}" \
                            "https://myrekatech.atlassian.net/rest/api/3/myself")

                        echo "HTTP Status: $HTTP_STATUS"

                        if [ "$HTTP_STATUS" != "200" ]; then
                            echo "Unable to verify Jira account identity."
                            echo "Jira response:"
                            cat jira-identity-response.json
                            exit 1
                        fi

                        python3 - <<'PY'
import json

with open("jira-identity-response.json", encoding="utf-8") as file:
    data = json.load(file)

print("Jira authentication successful!")
print("Display Name:", data.get("displayName", "Not available"))
print("Email Address:", data.get("emailAddress", "Hidden by Jira"))
print("Account ID:", data.get("accountId", "Not available"))
PY

                        echo "======================================"
                        echo "Jira identity check completed"
                        echo "======================================"
                    '''
                }
            }
        }
    }

    post {
        always {
            echo 'Publishing Playwright test reports...'

            junit(
                testResults: 'test-results/e2e-results.xml',
                allowEmptyResults: true
            )

            publishHTML(target: [
                allowMissing: true,
                alwaysLinkToLastBuild: true,
                keepAll: true,
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright HTML Report'
            ])

            archiveArtifacts(
                artifacts: 'test-results/**,playwright-report/**,jira-comment.json,jenkins-build-description.txt,jira-identity-response.json',
                allowEmptyArchive: true
            )

            script {
                if (fileExists('jenkins-build-description.txt')) {
                    currentBuild.description = readFile(
                        'jenkins-build-description.txt'
                    )
                }
            }

            echo 'Pipeline post-processing completed.'
        }
    }
}
