
pipeline {
    agent any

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

        stage('Install Chromium') {
            steps {
                sh 'npx playwright install chromium'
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
            // 1. Publish JUnit results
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

            // 3. Archive reports
            archiveArtifacts(
                artifacts: 'test-results/**,playwright-report/**',
                allowEmptyArchive: true
            )
        }
    }
}
