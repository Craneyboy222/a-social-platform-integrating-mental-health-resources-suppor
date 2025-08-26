provider "aws" {
  region = "us-west-2"
}

resource "aws_s3_bucket" "app_bucket" {
  bucket = "enterprise-app-backup"
  acl    = "private"
}

resource "aws_rds_cluster" "db_cluster" {
  cluster_identifier = "enterprise-app-db"
  engine             = "aurora-postgresql"
  master_username    = "master"
  master_password    = "${var.master_password}"
  backup_retention_period = 7
  preferred_backup_window = "07:00-09:00"
}
