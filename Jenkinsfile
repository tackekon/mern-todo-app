pipeline {
    agent any

    environment {
        SSH_IP = credentials('ip-server-run')
        SSH_AUTH = credentials('ssh-private')
    }

    stages {
        stage('Checkout Code') {
            steps {
                git branch: 'master',
                    url: 'https://github.com/tackekon/mern-todo-app'
            }
        }

        stage('Build Docker Images') {
            steps {
                sh '''
                    docker build -t mern-todo-backend:${BUILD_NUMBER} ./backend
                    docker build -t mern-todo-frontend:${BUILD_NUMBER} ./frontend
                '''
            }
        }

        stage('Deploy to EC2') {
            steps {
                sh '''
                    install -d -m 700 ~/.ssh
                    ssh -o StrictHostKeyChecking=accept-new \
                        -i "$SSH_AUTH" "$SSH_AUTH_USR@$SSH_IP" \
                        'cd /opt/mern-todo-app && git pull --ff-only origin master && docker compose up -d --build'
                '''
            }
        }
    }
}