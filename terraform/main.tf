provider "aws" {
  region = var.aws_region
}

resource "aws_elastic_beanstalk_application" "app" {
  name        = "quotes-scraper-app"
  description = "Java Quotes Scraper Application"
}

resource "aws_elastic_beanstalk_environment" "env" {
  name                = "quotes-scraper-env"
  application         = aws_elastic_beanstalk_application.app.name
  solution_stack_name = "64bit Amazon Linux 2023 v4.3.0 running Docker"

  setting {
    namespace = "aws:autoscaling:launchconfiguration"
    name      = "InstanceType"
    value     = "t3.micro"
  }

  setting {
    namespace = "aws:elasticbeanstalk:environment"
    name      = "EnvironmentType"
    value     = "SingleInstance"
  }
}
