pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                script {
                    if (isUnix()) {
                        sh 'npm ci'
                    } else {
                        bat 'call npm ci'
                    }
                }
            }
        }

        stage('Run Data-Driven API Tests') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'ecom-api-credentials',
                    usernameVariable: 'API_EMAIL',
                    passwordVariable: 'API_PASSWORD'
                )]) {
                    script {
                        if (isUnix()) {
                            sh 'npm run test:runner'
                        } else {
                            bat 'call npm run test:runner'
                        }
                    }
                }
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'reports/*.html', allowEmptyArchive: true
        }
        success {
            echo 'E-Commerce API Automation Suite Passed!'
        }
        failure {
            echo 'E-Commerce API Automation Suite Failed! Check archived HTML report.'
        }
    }
}