pipeline {
    agent any

    environment {
        MYSQL_ROOT_PASSWORD = credentials('mysql-root-password')
    }

    stages {
        stage('Checkout') {
            steps { checkout scm }
        }

        stage('Test') {
            steps {
                sh '''
                  docker run --rm -v "$PWD/backend":/app -w /app node:20-alpine \
                    sh -c "npm install && npm test"
                '''
            }
        }

        stage('Build') {
            steps { sh 'docker compose build' }
        }

        stage('Deploy') {
            steps { sh 'docker compose up -d --remove-orphans' }
        }

        stage('Verify') {
            steps {
                sh 'sleep 25'
                sh 'docker compose ps'
                sh 'curl -f http://localhost:8082/api/health'
            }
        }
    }

    post {
        success { echo 'Deployment successful' }
        failure { echo 'Pipeline failed, check logs' }
    }
}
