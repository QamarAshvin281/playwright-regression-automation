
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

        stage('Publish Results to Jira') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'jira-cloud-api',
                        usernameVariable: 'JIRA_USER',
                        passwordVariable: 'JIRA_TOKEN'
                    )
                ]) {
                    sh '''
                        echo "Publishing Playwright results to Jira..."

                        curl --silent --show-error --fail \
                            --request POST \
                            --user "$JIRA_USER:$JIRA_TOKEN" \
                            --header "Content-Type: application/json" \
                            --data @jira-comment.json \
                            "https://myrekatech.atlassian.net/rest/api/3/issue/PRW-1/comment"

                        echo "Jira comment published successfully!"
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

            // Archive test reports and Jira JSON
            archiveArtifacts(
                artifacts: 'test-results/**,playwright-report/**,jira-comment.json,jenkins-build-description.txt',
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
