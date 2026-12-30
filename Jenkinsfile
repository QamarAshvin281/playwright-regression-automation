
pipeline {
    agent any

    tools {
        nodejs 'NodeJS-24'
    }

    options {
        disableConcurrentBuilds()
    }

    stages {

        stage('Verify Environment') {
            steps {
                sh 'git --version'
                sh 'node -v'
                sh 'npm -v'
                sh 'python3 --version'
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Verify Playwright') {
            steps {
                sh 'npx playwright --version'
            }
        }

        stage('Install Chromium') {
            steps {
                sh 'npx playwright install chromium'
            }
        }

        stage('Test Chromium Launch') {
            steps {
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
                    sh 'npx playwright test tests/regression/regression.spec.ts'
                }
            }
        }

        stage('Generate Jira Results') {
            steps {
                sh 'chmod +x publish-jira-results.sh'
                sh './publish-jira-results.sh'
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
                        echo "Checking Jira issue access..."

                        HTTP_STATUS=$(curl --silent --show-error \
                            --user "$JIRA_USER:$JIRA_TOKEN" \
                            --header "Accept: application/json" \
                            --output jira-check-response.json \
                            --write-out "%{http_code}" \
                            "https://myrekatech.atlassian.net/rest/api/3/issue/PRW-1?fields=summary")

                        echo "HTTP Status: $HTTP_STATUS"

                        echo "Jira response:"
                        cat jira-check-response.json

                        if [ "$HTTP_STATUS" != "200" ]; then
                            echo "Jira issue access check failed."
                            exit 1
                        fi

                        echo "Jenkins can access Jira issue PRW-1."
                    '''
                }
            }
        }
    }

    post {
        always {

            // Publish JUnit test results
            junit(
                allowEmptyResults: true,
                testResults: 'test-results/e2e-results.xml'
            )

            // Publish Playwright HTML report
            publishHTML(target: [
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright HTML Report',
                keepAll: true,
                alwaysLinkToLastBuild: true,
                allowMissing: true
            ])

            // Archive test reports and Jira diagnostic response
            archiveArtifacts(
                artifacts: 'test-results/**,playwright-report/**,jira-comment.json,jenkins-build-description.txt,jira-check-response.json',
                allowEmptyArchive: true
            )

            // Update Jenkins build description
            script {
                if (fileExists('jenkins-build-description.txt')) {
                    currentBuild.description =
                        readFile('jenkins-build-description.txt').trim()
                }
            }
        }
    }
}
