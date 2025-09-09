🔑 1. Authentication
Register User

POST /api/auth/register

[
  {
    "username": "admin_user",
    "email": "admin@example.com",
    "password": "12345",
    "role": "Admin"
  },
  {
    "username": "employer_user",
    "email": "employer@example.com",
    "password": "12345",
    "role": "Employer"
  },
  {
    "username": "candidate_user",
    "email": "candidate@example.com",
    "password": "12345",
    "role": "Candidate"
  }
]


Login User

POST /api/auth/login

{
  "email": "admin@example.com",
  "password": "password123",
  "role": "Admin"
}
{
  "email": "employer@example.com",
  "password": "password123",
  "role": "Employer"
}

{
  "email": "candidate@example.com",
  "password": "password123",
  "role": "Candidate"
}


👉 Copy the returned token and set it in Postman:

Authorization tab → Bearer Token → paste token

👨‍💼 2. Employer
Register Employer

POST /api/employers/register

{
  "companyName": "TechCorp",
  "industry": "Software",
  "website": "https://techcorp.com",
  "description": "Leading tech solutions company",
  "user": "<userId_from_auth>"
}

Update Employer

PUT /api/employers/:id

{
  "companyName": "TechCorp Updated",
  "industry": "AI & ML"
}

Post Job

POST /api/employers/:employerId/jobs

{
  "title": "Full Stack Developer",
  "description": "Build and maintain web applications",
  "location": "Addis Ababa",
  "salary": 80000,
  "requirement": "3+ years experience",
  "jobType": "Full-time"
}

👨‍🎓 3. Candidate
Register Candidate (with resume file)

POST /api/candidates/register

Body → form-data:

fullname: John Candidate

skills: ["Node.js","React","MongoDB"]

resume: (choose file)

📄 4. Resume
Upload Resume

POST /api/resumes/upload

Body → form-data:

resume: (choose file)

💼 5. Jobs
Get All Jobs (with optional filters)

GET /api/jobs?location=Addis&keyword=Developer

Get Single Job

GET /api/jobs/:jobId

Update Job

PUT /api/jobs/:jobId

{
  "title": "Backend Developer",
  "salary": 90000
}

Delete Job

DELETE /api/jobs/:jobId

📩 6. Applications
Apply for Job

POST /api/jobs/:jobId/apply

{}


👉 (Candidate must be logged in; candidateId is auto-fetched from token)

Update Application Status (Employer)

PUT /api/applications/:id

{
  "status": "Approved"
}

🛠 7. Admin
Get Dashboard

GET /api/admin/dashboard

Delete User

DELETE /api/admin/users/:id