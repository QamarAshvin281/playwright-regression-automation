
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
                sh 'npx playwright test tests/regression/regression.spec.ts'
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

            // 3. Archive test reports
            archiveArtifacts(
                artifacts: 'test-results/**,playwright-report/**',
                allowEmptyArchive: true
            )
        }
    }
}
