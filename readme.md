Video demo:
1. Terraform, ansible, nginx, Jenkins, Github actions
https://www.youtube.com/watch?v=gpNc7E4D8ng

2. Grafana, Prometheus






docker volume create devops-aws-config

docker buildx build --load -t devops-tools:core -f 'D:\cuoi_khoa\mern-todo-app\infra\devops\Dockerfile' 'D:\cuoi_khoa\mern-todo-app\infra\devops'

docker run -dit --name devops-tools --mount "type=bind,source=D:\cuoi_khoa\mern-todo-app\infra,target=/workspace" --mount "type=volume,source=devops-aws-config,target=/root/.aws" devops-tools:core