```bash
docker volume create devops-aws-config

docker buildx build --load -t devops-tools:core -f 'D:\cuoi_khoa\mern-todo-app\infra\devops\Dockerfile' 'D:\cuoi_khoa\mern-todo-app\infra\devops'

docker run -dit --name devops-tools --mount "type=bind,source=D:\cuoi_khoa\mern-todo-app\infra,target=/workspace" --mount "type=volume,source=devops-aws-config,target=/root/.aws" devops-tools:core





docker buildx build --load -t devops-tools:core -f 'D:\cuoi_khoa\mern-todo-app\infra\devops\Dockerfile' 'D:\cuoi_khoa\mern-todo-app\infra\devops'

docker start devops-tools

docker exec -it devops-tools bash

terraform version && aws sts get-caller-identity && ansible-playbook --version

cd /workspace/terraform
terraform apply

# Power shell  Windows chạy lệnh để copy key PEM vào devops-tools
docker cp 'D:\key\devops.pem' devops-tools:/root/devops.pem
docker exec devops-tools chmod 600 /root/devops.pem
# Power shell copy file .env
docker cp 'D:\cuoi_khoa\mern-todo-app\backend\.env' devops-tools:/tmp/backend.env



ansible web -i /workspace/ansible/inventory.ini -m ansible.builtin.ping

# Nếu trả về SUCCESS, chạy playbook cài Docker:
ansible-playbook -i /workspace/ansible/inventory.ini /workspace/ansible/install-docker.yml

ansible-playbook -i /workspace/ansible/inventory.ini /workspace/ansible/deploy-app.yml

# Power shell copy file cấu hình ssl
docker cp 'D:\cuoi_khoa\mern-todo-app\ssl\quan.date.cer' devops-tools:/tmp/quan.date.cer
docker cp 'D:\cuoi_khoa\mern-todo-app\ssl\quan.date.key' devops-tools:/tmp/quan.date.key

ansible-playbook -i /workspace/ansible/inventory.ini /workspace/ansible/configure-todo-nginx.yml
```

``` bash cài grafana và prometheus
# copy thư mục monitor vào máy EC2 /home/ubuntu/  (54.251.1.226)

cd /etc/nginx/sites-available
sudo vim grafana.quan.date.conf
sudo vim prometheus.quan.date.conf
sudo ln -s /etc/nginx/sites-available/grafana.quan.date.conf /etc/nginx/sites-enabled
sudo ln -s /etc/nginx/sites-available/prometheus.quan.date.conf /etc/nginx/sites-enabled




# Chạy trên máy EC2 "To Do App"
sudo docker run -d \
  --name node_exporter \
  --restart unless-stopped \
  --network host \
  --pid host \
  -v "/:/host:ro,rslave" \
  quay.io/prometheus/node-exporter:v1.12.1 \
  --path.rootfs=/host
```