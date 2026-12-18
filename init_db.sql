CREATE DATABASE IF NOT EXISTS lamp_lab
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS lamp_lab.submissions (
  id           VARCHAR(32)  PRIMARY KEY,
  title        VARCHAR(120) NOT NULL,
  category     VARCHAR(32)  NOT NULL,
  entrant_name VARCHAR(80)  NOT NULL,
  email        VARCHAR(120) NOT NULL,
  organization VARCHAR(120) NOT NULL,
  description  TEXT         NOT NULL,
  file_name    VARCHAR(255) NOT NULL,
  mime_type    VARCHAR(64)  NOT NULL,
  file_size    INT          NOT NULL,
  sha256       CHAR(64)     NOT NULL,
  file_data    LONGBLOB     NOT NULL,
  created_at   VARCHAR(32)  NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

GRANT SELECT, INSERT, UPDATE, DELETE ON lamp_lab.submissions TO 'lamp_app'@'%';
FLUSH PRIVILEGES;
