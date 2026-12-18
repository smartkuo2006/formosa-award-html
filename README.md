# 2026 福爾摩沙設計獎 線上徵件網站（靜態 HTML + LAMP RDS 檢查版）

本資料夾可直接上傳至公開 GitHub Repository，並在 AWS EC2（Amazon Linux 2023 + Apache / PHP）透過 `git clone` 一鍵部署至 `/var/www/html`。

## 檔案說明

- `index.html`、`css/styles.css`、`js/app.js`：純前端徵件報名與作品畫廊（免後端 API，支援報名、圖檔/PDF 預覽、作品篩選與搜尋）
- `rds.php`：LAMP Lab 專用 RDS MySQL 連線驗證頁（讀取 `/etc/lamp-rds.ini` 顯示 `lamp_lab.messages`）

## EC2（Session Manager）一鍵拉取部署指令

完成 Apache 與 PHP 安裝後，在 Session Manager 貼上以下指令：

```bash
sudo dnf install -y git
sudo rm -rf /var/www/html/*
sudo git clone https://github.com/<你的GitHub帳號>/<你的Repo名稱>.git /var/www/html
sudo chown -R ec2-user:apache /var/www/html
```

部署完成後開啟：
- 前台網站：`http://<你的ALB-DNS>/`
- RDS 資料庫驗證：`http://<你的ALB-DNS>/rds.php`

