# TaskFlow - 3-Tier App with Automated CI/CD

Task manager deployed automatically on AWS EC2.

**Flow:** GitHub push -> Webhook -> Jenkins -> Docker Compose -> AWS EC2

| Tier | Technology |
|---|---|
| Frontend | Nginx + HTML/JS |
| Backend | Node.js (Express) |
| Database | MySQL 8.0 |

## Pipeline stages
Checkout -> Test -> Build -> Deploy -> Verify (health check)

## Security
- DB password stored in Jenkins Credentials (not in Git)
- MySQL port not exposed publicly

## Live URL
http://<EC2-PUBLIC-IP>:8082
