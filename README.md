# 2026 福爾摩沙設計獎 線上徵件系統（LAMP + RDS MySQL + GitHub 版）

放在 AWS EC2（Apache + PHP + RDS MySQL）上時，前端上傳的作品表單與圖片會透過 `api.php` 直接存入 RDS MySQL（`LONGBLOB`）；若只開 GitHub Pages 靜態預覽，會自動退回本機瀏覽器預覽模式。

## 在 EC2（Session Manager）只要貼 2 段指令

### 第 1 段：把網站從 GitHub 拉進 Apache
（先照 LAMP 手冊第 03 節裝完 `httpd` 與 `php-mysqli`）

```bash
sudo dnf install -y git
sudo rm -rf /var/www/html/*
sudo git clone https://github.com/smartkuo2006/formosa-award-html.git /var/www/html
sudo chown -R ec2-user:apache /var/www/html
```

### 第 2 段：在 RDS 建立作品資料表並授權給 `lamp_app`
（先照 LAMP 手冊第 06 節設好 `RDS_HOST`、`DB_ADMIN` 與 `/etc/lamp-rds.ini`，然後貼上這行並輸入 RDS 管理密碼）

```bash
mysql -h "$RDS_HOST" -P 3306 -u "$DB_ADMIN" -p < /var/www/html/init_db.sql
```

完成後打開 `http://<你的ALB-DNS>/`：
- 頁尾會顯示 **`儲存模式：AWS RDS MySQL（已連線）`**
- 前台送出報名與圖片 → 直接寫進 RDS `lamp_lab.submissions`，換手機或別台電腦開同一個網址都看得到剛剛上傳的圖片！
- 打開 `http://<你的ALB-DNS>/rds.php` → 也可同時驗證原本手冊第 07 節的 `lamp_lab.messages`。
