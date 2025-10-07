# คู่มือการใช้งาน Classroom API - KKU

## ข้อมูลทั่วไป

**Base URL:** `https://cis.kku.ac.th/api/classroom`  
**Version:** 1.0.0  
**Protocol:** OAS 3.0  
**ติดต่อฝ่ายสนับสนุน:** support@example.com

API นี้เป็นระบบจัดการข้อมูลห้องเรียน รวมถึงข้อมูลบริษัท โรงเรียน โปรไฟล์ผู้ใช้ และฟีเจอร์โซเชียลมีเดีย เช่น โพสต์สถานะ การกดไลค์ และการแสดงความคิดเห็น

---

## สารบัญ

1. [การยืนยันตัวตน (Authentication)](#1-การยืนยันตัวตน-authentication)
2. [การจัดการโปรไฟล์ (Profile)](#2-การจัดการโปรไฟล์-profile)
3. [การจัดการข้อมูลบริษัท (Company)](#3-การจัดการข้อมูลบริษัท-company)
4. [การจัดการข้อมูลโรงเรียน (School)](#4-การจัดการข้อมูลโรงเรียน-school)
5. [การจัดการข้อมูลครูผู้สอน (Teacher)](#5-การจัดการข้อมูลครูผู้สอน-teacher)
6. [การจัดการชั้นเรียน (Class)](#6-การจัดการชั้นเรียน-class)
7. [การจัดการโพสต์สถานะ (Status)](#7-การจัดการโพสต์สถานะ-status)
8. [การกดไลค์ (Like)](#8-การกดไลค์-like)
9. [การแสดงความคิดเห็น (Comment)](#9-การแสดงความคิดเห็น-comment)

---

## 1. การยืนยันตัวตน (Authentication)

### 1.1 เข้าสู่ระบบ (Sign In)

**Endpoint:** `POST /signin`  
**คำอธิบาย:** ใช้สำหรับเข้าสู่ระบบและรับ JWT token เพื่อใช้ในการเรียก API อื่นๆ

#### Request Body (JSON)
```json
{
  "username": "string",
  "password": "string"
}
```

#### Response (200 - Success)
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "string",
    "username": "string",
    "email": "string"
  }
}
```

#### ตัวอย่างการใช้งาน

**cURL:**
```bash
curl -X POST "https://cis.kku.ac.th/api/classroom/signin" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "your_username",
    "password": "your_password"
  }'
```

**JavaScript (Fetch API):**
```javascript
const response = await fetch('https://cis.kku.ac.th/api/classroom/signin', {
  method: 'POST',
  headers: {
    'x-api-key': 'YOUR_API_KEY',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    username: 'your_username',
    password: 'your_password'
  })
});

const data = await response.json();
const token = data.token; // เก็บ token ไว้ใช้งาน
```

**Python:**
```python
import requests

response = requests.post(
    'https://cis.kku.ac.th/api/classroom/signin',
    headers={'x-api-key': 'YOUR_API_KEY'},
    json={
        'username': 'your_username',
        'password': 'your_password'
    }
)

data = response.json()
token = data['token']  # เก็บ token ไว้ใช้งาน
```

#### การใช้ Token และ API Key ในการเรียก API

โดยทั่วไป ทุก endpoint (ยกเว้น `/signin`) ต้องส่ง Header ทั้งสองอย่างนี้:

```
x-api-key: YOUR_API_KEY
Authorization: Bearer YOUR_JWT_TOKEN
```

สำหรับ `POST /signin` ให้ส่งเฉพาะ:

```
x-api-key: YOUR_API_KEY
```

---

## 2. การจัดการโปรไฟล์ (Profile)

### 2.1 ดูข้อมูลโปรไฟล์ (Get Profile)

**Endpoint:** `GET /profile`  
**คำอธิบาย:** ดึงข้อมูลโปรไฟล์ของผู้ใช้ที่เข้าสู่ระบบ  
**Authentication:** ต้องการ Bearer Token

#### Headers
```
x-api-key: YOUR_API_KEY
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Response (200 - Success)
```json
{
  "id": "string",
  "username": "string",
  "email": "string",
  "profile": {
    "firstName": "string",
    "lastName": "string",
    "education": [],
    "job": []
  }
}
```

#### ตัวอย่างการใช้งาน

**cURL:**
```bash
curl -X GET "https://cis.kku.ac.th/api/classroom/profile" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**JavaScript:**
```javascript
const response = await fetch('https://cis.kku.ac.th/api/classroom/profile', {
  method: 'GET',
  headers: {
    'x-api-key': 'YOUR_API_KEY',
    'Authorization': 'Bearer YOUR_JWT_TOKEN'
  }
});

const profile = await response.json();
```

**Python:**
```python
import requests

headers = {
    'x-api-key': 'YOUR_API_KEY',
    'Authorization': 'Bearer YOUR_JWT_TOKEN'
}

response = requests.get(
    'https://cis.kku.ac.th/api/classroom/profile',
    headers=headers
)

profile = response.json()
```

### 2.2 อัพเดทโปรไฟล์ (Update Profile)

**Endpoint:** `PATCH /profile`  
**คำอธิบาย:** แก้ไขข้อมูลโปรไฟล์ของผู้ใช้  
**Authentication:** ต้องการ Bearer Token

#### Headers
```
x-api-key: YOUR_API_KEY
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json
```

#### Request Body (JSON)
```json
{
  "firstName": "string",
  "lastName": "string",
  "education": [],
  "job": []
}
```

#### ตัวอย่างการใช้งาน

**JavaScript:**
```javascript
const response = await fetch('https://cis.kku.ac.th/api/classroom/profile', {
  method: 'PATCH',
  headers: {
    'x-api-key': 'YOUR_API_KEY',
    'Authorization': 'Bearer YOUR_JWT_TOKEN',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    firstName: 'สมชาย',
    lastName: 'ใจดี'
  })
});

const updatedProfile = await response.json();
```

---

## 3. การจัดการข้อมูลบริษัท (Company)

### 3.1 ดึงรายการบริษัททั้งหมด (Get All Companies)

**Endpoint:** `GET /company`  
**คำอธิบาย:** ดึงข้อมูลบริษัททั้งหมดในระบบ

#### Headers
```
x-api-key: YOUR_API_KEY
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Response (200 - Success)
```json
{
  "companies": [
    {
      "id": "string",
      "name": "string",
      "description": "string"
    }
  ]
}
```

#### ตัวอย่างการใช้งาน

**cURL:**
```bash
curl -X GET "https://cis.kku.ac.th/api/classroom/company" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**JavaScript:**
```javascript
const response = await fetch('https://cis.kku.ac.th/api/classroom/company', {
  headers: {
    'x-api-key': 'YOUR_API_KEY',
    'Authorization': 'Bearer YOUR_JWT_TOKEN'
  }
});
const companies = await response.json();
```

### 3.2 ดึงข้อมูลบริษัทตาม ID (Get Company by ID)

**Endpoint:** `GET /company/{id}`  
**คำอธิบาย:** ดึงข้อมูลบริษัทเฉพาะ ID ที่ระบุ

#### Parameters
- `id` (path parameter, required): ID ของบริษัท

#### ตัวอย่างการใช้งาน

#### Headers
```
x-api-key: YOUR_API_KEY
Authorization: Bearer YOUR_JWT_TOKEN
```

**cURL:**
```bash
curl -X GET "https://cis.kku.ac.th/api/classroom/company/64a1b2c3d4e5f6789012345" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**JavaScript:**
```javascript
const companyId = '64a1b2c3d4e5f6789012345';
const response = await fetch(`https://cis.kku.ac.th/api/classroom/company/${companyId}` , {
  headers: {
    'x-api-key': 'YOUR_API_KEY',
    'Authorization': 'Bearer YOUR_JWT_TOKEN'
  }
});
const company = await response.json();
```

---

## 4. การจัดการข้อมูลโรงเรียน (School)

### 4.1 ดึงรายการโรงเรียนทั้งหมด (Get All Schools)

**Endpoint:** `GET /school`  
**คำอธิบาย:** ดึงข้อมูลโรงเรียนทั้งหมดในระบบ

#### Headers
```
x-api-key: YOUR_API_KEY
Authorization: Bearer YOUR_JWT_TOKEN
```

#### ตัวอย่างการใช้งาน

**cURL:**
```bash
curl -X GET "https://cis.kku.ac.th/api/classroom/school" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**JavaScript:**
```javascript
const response = await fetch('https://cis.kku.ac.th/api/classroom/school', {
  headers: {
    'x-api-key': 'YOUR_API_KEY',
    'Authorization': 'Bearer YOUR_JWT_TOKEN'
  }
});
const schools = await response.json();
```

### 4.2 ดึงข้อมูลโรงเรียนตาม ID (Get School by ID)

**Endpoint:** `GET /school/{id}`  
**คำอธิบาย:** ดึงข้อมูลโรงเรียนเฉพาะ ID ที่ระบุ

#### Parameters
- `id` (path parameter, required): ID ของโรงเรียน

#### ตัวอย่างการใช้งาน

#### Headers
```
x-api-key: YOUR_API_KEY
Authorization: Bearer YOUR_JWT_TOKEN
```

**JavaScript:**
```javascript
const schoolId = '64a1b2c3d4e5f6789012345';
const response = await fetch(`https://cis.kku.ac.th/api/classroom/school/${schoolId}` , {
  headers: {
    'x-api-key': 'YOUR_API_KEY',
    'Authorization': 'Bearer YOUR_JWT_TOKEN'
  }
});
const school = await response.json();
```

---

## 5. การจัดการข้อมูลครูผู้สอน (Teacher)

### 5.1 ดึงรายการครูทั้งหมด (Get All Teachers)

**Endpoint:** `GET /teacher`  
**คำอธิบาย:** ดึงข้อมูลครูผู้สอนทั้งหมดในระบบ

#### Headers
```
x-api-key: YOUR_API_KEY
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Response (200 - Success)
```json
{
  "teachers": [
    {
      "id": "string",
      "name": "string",
      "department": "string"
    }
  ]
}
```

#### ตัวอย่างการใช้งาน

**cURL:**
```bash
curl -X GET "https://cis.kku.ac.th/api/classroom/teacher" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**JavaScript:**
```javascript
const response = await fetch('https://cis.kku.ac.th/api/classroom/teacher', {
  headers: {
    'x-api-key': 'YOUR_API_KEY',
    'Authorization': 'Bearer YOUR_JWT_TOKEN'
  }
});
const teachers = await response.json();
```

---

## 6. การจัดการชั้นเรียน (Class)

### 6.1 ดึงข้อมูลผู้ใช้ตามปีที่เข้าศึกษา (Get Users by Enrollment Year)

**Endpoint:** `GET /class/{id}`  
**คำอธิบาย:** ดึงข้อมูลผู้ใช้ที่เข้าศึกษาในปีที่ระบุ

#### Parameters
- `id` (path parameter, required): ปีที่เข้าศึกษา (Enrollment Year)

#### ตัวอย่างการใช้งาน

#### Headers
```
x-api-key: YOUR_API_KEY
Authorization: Bearer YOUR_JWT_TOKEN
```

**cURL:**
```bash
curl -X GET "https://cis.kku.ac.th/api/classroom/class/2024" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**JavaScript:**
```javascript
const enrollmentYear = '2024';
const response = await fetch(`https://cis.kku.ac.th/api/classroom/class/${enrollmentYear}`, {
  headers: {
    'x-api-key': 'YOUR_API_KEY',
    'Authorization': 'Bearer YOUR_JWT_TOKEN'
  }
});
const classData = await response.json();
```

---

## 7. การจัดการโพสต์สถานะ (Status)

### 7.1 ดึงรายการโพสต์สถานะทั้งหมด (Get All Status Posts)

**Endpoint:** `GET /status`  
**คำอธิบาย:** ดึงข้อมูลโพสต์สถานะทั้งหมดในระบบ

#### Headers
```
x-api-key: YOUR_API_KEY
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Response (200 - Success)
```json
{
  "statuses": [
    {
      "id": "string",
      "userId": "string",
      "content": "string",
      "createdAt": "2024-01-01T00:00:00Z",
      "likes": 0,
      "comments": []
    }
  ]
}
```

#### ตัวอย่างการใช้งาน

**cURL:**
```bash
curl -X GET "https://cis.kku.ac.th/api/classroom/status" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**JavaScript:**
```javascript
const response = await fetch('https://cis.kku.ac.th/api/classroom/status', {
  headers: {
    'x-api-key': 'YOUR_API_KEY',
    'Authorization': 'Bearer YOUR_JWT_TOKEN'
  }
});
const statuses = await response.json();
```

**Python:**
```python
import requests

response = requests.get('https://cis.kku.ac.th/api/classroom/status', headers={'x-api-key': 'YOUR_API_KEY', 'Authorization': 'Bearer YOUR_JWT_TOKEN'})
statuses = response.json()
```

### 7.2 สร้างโพสต์สถานะใหม่ (Create a New Status Post)

**Endpoint:** `POST /status`  
**คำอธิบาย:** สร้างโพสต์สถานะใหม่  
**Authentication:** ต้องการ Bearer Token

#### Headers
```
x-api-key: YOUR_API_KEY
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json
```

#### Request Body (JSON)
```json
{
  "content": "string"
}
```

#### Response (200 - Success)
```json
{
  "id": "64a1b2c3d4e5f6789012345",
  "userId": "string",
  "content": "string",
  "createdAt": "2024-01-01T00:00:00Z"
}
```

#### ตัวอย่างการใช้งาน

**cURL:**
```bash
curl -X POST "https://cis.kku.ac.th/api/classroom/status" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "content": "สวัสดีครับ นี่คือโพสต์แรกของผม"
  }'
```

**JavaScript:**
```javascript
const response = await fetch('https://cis.kku.ac.th/api/classroom/status', {
  method: 'POST',
  headers: {
    'x-api-key': 'YOUR_API_KEY',
    'Authorization': 'Bearer YOUR_JWT_TOKEN',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    content: 'สวัสดีครับ นี่คือโพสต์แรกของผม'
  })
});

const newStatus = await response.json();
console.log('สร้างโพสต์สำเร็จ ID:', newStatus.id);
```

**Python:**
```python
import requests

headers = {
    'x-api-key': 'YOUR_API_KEY',
    'Authorization': 'Bearer YOUR_JWT_TOKEN',
    'Content-Type': 'application/json'
}

data = {
    'content': 'สวัสดีครับ นี่คือโพสต์แรกของผม'
}

response = requests.post(
    'https://cis.kku.ac.th/api/classroom/status',
    headers=headers,
    json=data
)

new_status = response.json()
print(f"สร้างโพสต์สำเร็จ ID: {new_status['id']}")
```

### 7.3 ดึงข้อมูลโพสต์สถานะตาม ID (Get Status Post by ID)

**Endpoint:** `GET /status/{id}`  
**คำอธิบาย:** ดึงข้อมูลโพสต์สถานะเฉพาะ ID ที่ระบุ

#### Parameters
- `id` (path parameter, required): ID ของโพสต์สถานะ (ตัวอย่าง: 64a1b2c3d4e5f6789012345)

#### Response (200 - Success)
```json
{
  "id": "64a1b2c3d4e5f6789012345",
  "userId": "string",
  "content": "string",
  "createdAt": "2024-01-01T00:00:00Z",
  "likes": 0,
  "comments": []
}
```

#### Response Codes อื่นๆ
- **404:** ไม่พบโพสต์สถานะ
- **500:** เกิดข้อผิดพลาดภายในเซิร์ฟเวอร์

#### ตัวอย่างการใช้งาน

#### Headers
```
x-api-key: YOUR_API_KEY
Authorization: Bearer YOUR_JWT_TOKEN
```

**cURL:**
```bash
curl -X GET "https://cis.kku.ac.th/api/classroom/status/64a1b2c3d4e5f6789012345" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**JavaScript:**
```javascript
const statusId = '64a1b2c3d4e5f6789012345';
const response = await fetch(`https://cis.kku.ac.th/api/classroom/status/${statusId}`, {
  headers: {
    'x-api-key': 'YOUR_API_KEY',
    'Authorization': 'Bearer YOUR_JWT_TOKEN'
  }
});

if (response.ok) {
  const status = await response.json();
  console.log('เนื้อหาโพสต์:', status.content);
} else if (response.status === 404) {
  console.log('ไม่พบโพสต์สถานะ');
}
```

**Python:**
```python
import requests

status_id = '64a1b2c3d4e5f6789012345'
response = requests.get(
    f'https://cis.kku.ac.th/api/classroom/status/{status_id}',
    headers={'x-api-key': 'YOUR_API_KEY', 'Authorization': 'Bearer YOUR_JWT_TOKEN'}
)

if response.status_code == 200:
    status = response.json()
    print(f"เนื้อหาโพสต์: {status['content']}")
elif response.status_code == 404:
    print('ไม่พบโพสต์สถานะ')
```

### 7.4 ลบโพสต์สถานะ (Delete Status Post)

**Endpoint:** `DELETE /status/{id}`  
**คำอธิบาย:** ลบโพสต์สถานะ โดยเฉพาะเจ้าของโพสต์เท่านั้นที่สามารถลบได้  
**Authentication:** ต้องการ Bearer Token

#### Headers
```
x-api-key: YOUR_API_KEY
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Parameters
- `id` (path parameter, required): ID ของโพสต์สถานะที่ต้องการลบ (ตัวอย่าง: 64a1b2c3d4e5f6789012345)

#### Response Codes

| Status Code | คำอธิบาย | ตัวอย่าง Response |
|-------------|----------|-------------------|
| **200** | ลบโพสต์สถานะสำเร็จ | `{ "message": "Status post deleted successfully" }` |
| **400** | Bad Request - ไม่ได้ระบุ Status ID | `{ "error": "Status ID is required" }` |
| **401** | Unauthorized - ไม่มีข้อมูลการยืนยันตัวตนหรือไม่ถูกต้อง | `{ "error": "Authentication information is missing or invalid" }` |
| **403** | Forbidden - ไม่ใช่เจ้าของโพสต์ | `{ "error": "Forbidden - Not the owner of the status" }` |
| **404** | Not Found - ไม่พบโพสต์สถานะ | `{ "error": "Status post not found" }` |
| **500** | Internal Server Error - เกิดข้อผิดพลาดภายในเซิร์ฟเวอร์ | `{ "error": "Internal server error" }` |

#### ตัวอย่างการใช้งาน

**cURL:**
```bash
curl -X DELETE "https://cis.kku.ac.th/api/classroom/status/64a1b2c3d4e5f6789012345" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**JavaScript:**
```javascript
const statusId = '64a1b2c3d4e5f6789012345';

const response = await fetch(`https://cis.kku.ac.th/api/classroom/status/${statusId}`, {
  method: 'DELETE',
  headers: {
    'x-api-key': 'YOUR_API_KEY',
    'Authorization': 'Bearer YOUR_JWT_TOKEN'
  }
});

if (response.status === 200) {
  const result = await response.json();
  console.log('ลบโพสต์สำเร็จ:', result.message);
} else if (response.status === 403) {
  console.log('ข้อผิดพลาด: คุณไม่ใช่เจ้าของโพสต์นี้');
} else if (response.status === 404) {
  console.log('ข้อผิดพลาด: ไม่พบโพสต์สถานะ');
} else if (response.status === 401) {
  console.log('ข้อผิดพลาด: กรุณาเข้าสู่ระบบใหม่');
}
```

**Python:**
```python
import requests

status_id = '64a1b2c3d4e5f6789012345'
headers = {
    'x-api-key': 'YOUR_API_KEY',
    'Authorization': 'Bearer YOUR_JWT_TOKEN'
}

response = requests.delete(
    f'https://cis.kku.ac.th/api/classroom/status/{status_id}',
    headers=headers
)

if response.status_code == 200:
    result = response.json()
    print(f"ลบโพสต์สำเร็จ: {result['message']}")
elif response.status_code == 403:
    print('ข้อผิดพลาด: คุณไม่ใช่เจ้าของโพสต์นี้')
elif response.status_code == 404:
    print('ข้อผิดพลาด: ไม่พบโพสต์สถานะ')
elif response.status_code == 401:
    print('ข้อผิดพลาด: กรุณาเข้าสู่ระบบใหม่')
else:
    print(f'ข้อผิดพลาด: {response.status_code}')
```

**TypeScript (with Error Handling):**
```typescript
interface DeleteStatusResponse {
  message: string;
}

interface ErrorResponse {
  error: string;
}

async function deleteStatus(statusId: string, token: string): Promise<void> {
  try {
    const response = await fetch(`https://cis.kku.ac.th/api/classroom/status/${statusId}`, {
      method: 'DELETE',
      headers: {
        'x-api-key': 'YOUR_API_KEY',
        'Authorization': `Bearer ${token}`
      }
    });

    if (response.ok) {
      const data: DeleteStatusResponse = await response.json();
      console.log('✓ ลบโพสต์สำเร็จ:', data.message);
    } else {
      const error: ErrorResponse = await response.json();
      
      switch (response.status) {
        case 400:
          console.error('✗ ข้อผิดพลาด: ไม่ได้ระบุ Status ID');
          break;
        case 401:
          console.error('✗ ข้อผิดพลาด: กรุณาเข้าสู่ระบบใหม่');
          break;
        case 403:
          console.error('✗ ข้อผิดพลาด: คุณไม่มีสิทธิ์ลบโพสต์นี้');
          break;
        case 404:
          console.error('✗ ข้อผิดพลาด: ไม่พบโพสต์สถานะ');
          break;
        case 500:
          console.error('✗ ข้อผิดพลาด: เกิดข้อผิดพลาดภายในเซิร์ฟเวอร์');
          break;
        default:
          console.error('✗ ข้อผิดพลาดที่ไม่ทราบสาเหตุ:', error.error);
      }
    }
  } catch (error) {
    console.error('✗ เกิดข้อผิดพลาดในการเชื่อมต่อ:', error);
  }
}

// การใช้งาน
deleteStatus('64a1b2c3d4e5f6789012345', 'YOUR_JWT_TOKEN');
```

#### ข้อควรระวัง
1. **สิทธิ์การลบ:** เฉพาะเจ้าของโพสต์เท่านั้นที่สามารถลบได้ หากพยายามลบโพสต์ของคนอื่นจะได้รับ Error 403
2. **Token หมดอายุ:** หาก Token หมดอายุจะได้รับ Error 401 ให้ทำการ Sign In ใหม่
3. **ID ไม่ถูกต้อง:** ตรวจสอบให้แน่ใจว่า ID ที่ส่งไปเป็นรูปแบบที่ถูกต้อง (ObjectId ของ MongoDB)

---

## 8. การกดไลค์ (Like)

### 8.1 กดไลค์โพสต์สถานะ (Like a Status Post)

**Endpoint:** `POST /like`  
**คำอธิบาย:** กดไลค์โพสต์สถานะ  
**Authentication:** ต้องการ Bearer Token

#### Headers
```
x-api-key: YOUR_API_KEY
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json
```

#### Request Body (JSON)
```json
{
  "statusId": "string"
}
```

#### ตัวอย่างการใช้งาน

**cURL:**
```bash
curl -X POST "https://cis.kku.ac.th/api/classroom/like" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "statusId": "64a1b2c3d4e5f6789012345"
  }'
```

**JavaScript:**
```javascript
const response = await fetch('https://cis.kku.ac.th/api/classroom/like', {
  method: 'POST',
  headers: {
    'x-api-key': 'YOUR_API_KEY',
    'Authorization': 'Bearer YOUR_JWT_TOKEN',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    statusId: '64a1b2c3d4e5f6789012345'
  })
});

const result = await response.json();
console.log('กดไลค์สำเร็จ');
```

**Python:**
```python
import requests

headers = {
    'x-api-key': 'YOUR_API_KEY',
    'Authorization': 'Bearer YOUR_JWT_TOKEN',
    'Content-Type': 'application/json'
}

data = {
    'statusId': '64a1b2c3d4e5f6789012345'
}

response = requests.post(
    'https://cis.kku.ac.th/api/classroom/like',
    headers=headers,
    json=data
)

if response.status_code == 200:
    print('กดไลค์สำเร็จ')
```

### 8.2 ยกเลิกการกดไลค์ (Unlike a Status Post)

**Endpoint 1:** `DELETE /like`  
**Endpoint 2:** `DELETE /unlike`  
**คำอธิบาย:** ยกเลิกการกดไลค์โพสต์สถานะ  
**Authentication:** ต้องการ Bearer Token

#### Headers
```
x-api-key: YOUR_API_KEY
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json
```

#### Request Body (JSON)
```json
{
  "statusId": "string"
}
```

#### ตัวอย่างการใช้งาน

**JavaScript:**
```javascript
const response = await fetch('https://cis.kku.ac.th/api/classroom/like', {
  method: 'DELETE',
  headers: {
    'x-api-key': 'YOUR_API_KEY',
    'Authorization': 'Bearer YOUR_JWT_TOKEN',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    statusId: '64a1b2c3d4e5f6789012345'
  })
});

const result = await response.json();
console.log('ยกเลิกไลค์สำเร็จ');
```

---

## 9. การแสดงความคิดเห็น (Comment)

### 9.1 เพิ่มความคิดเห็นในโพสต์สถานะ (Add a Comment)

**Endpoint:** `POST /comment`  
**คำอธิบาย:** เพิ่มความคิดเห็นในโพสต์สถานะ  
**Authentication:** ต้องการ Bearer Token

#### Headers
```
x-api-key: YOUR_API_KEY
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json
```

#### Request Body (JSON)
```json
{
  "statusId": "string",
  "content": "string"
}
```

#### Response (200 - Success)
```json
{
  "id": "string",
  "statusId": "string",
  "userId": "string",
  "content": "string",
  "createdAt": "2024-01-01T00:00:00Z"
}
```

#### ตัวอย่างการใช้งาน

**cURL:**
```bash
curl -X POST "https://cis.kku.ac.th/api/classroom/comment" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "statusId": "64a1b2c3d4e5f6789012345",
    "content": "ความคิดเห็นของผม"
  }'
```

**JavaScript:**
```javascript
const response = await fetch('https://cis.kku.ac.th/api/classroom/comment', {
  method: 'POST',
  headers: {
    'x-api-key': 'YOUR_API_KEY',
    'Authorization': 'Bearer YOUR_JWT_TOKEN',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    statusId: '64a1b2c3d4e5f6789012345',
    content: 'ความคิดเห็นของผม'
  })
});

const newComment = await response.json();
console.log('เพิ่มความคิดเห็นสำเร็จ ID:', newComment.id);
```

**Python:**
```python
import requests

headers = {
    'x-api-key': 'YOUR_API_KEY',
    'Authorization': 'Bearer YOUR_JWT_TOKEN',
    'Content-Type': 'application/json'
}

data = {
    'statusId': '64a1b2c3d4e5f6789012345',
    'content': 'ความคิดเห็นของผม'
}

response = requests.post(
    'https://cis.kku.ac.th/api/classroom/comment',
    headers=headers,
    json=data
)

new_comment = response.json()
print(f"เพิ่มความคิดเห็นสำเร็จ ID: {new_comment['id']}")
```

### 9.2 ลบความคิดเห็น (Delete a Comment)

**Endpoint:** `DELETE /comment/{id}`  
**คำอธิบาย:** ลบความคิดเห็น  
**Authentication:** ต้องการ Bearer Token

#### Headers
```
x-api-key: YOUR_API_KEY
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Parameters
- `id` (path parameter, required): ID ของความคิดเห็นที่ต้องการลบ

#### ตัวอย่างการใช้งาน

**cURL:**
```bash
curl -X DELETE "https://cis.kku.ac.th/api/classroom/comment/64a1b2c3d4e5f6789012345" \
  -H "x-api-key: YOUR_API_KEY" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**JavaScript:**
```javascript
const commentId = '64a1b2c3d4e5f6789012345';

const response = await fetch(`https://cis.kku.ac.th/api/classroom/comment/${commentId}`, {
  method: 'DELETE',
  headers: {
    'x-api-key': 'YOUR_API_KEY',
    'Authorization': 'Bearer YOUR_JWT_TOKEN'
  }
});

if (response.ok) {
  console.log('ลบความคิดเห็นสำเร็จ');
}
```

**Python:**
```python
import requests

comment_id = '64a1b2c3d4e5f6789012345'
headers = {
    'x-api-key': 'YOUR_API_KEY',
    'Authorization': 'Bearer YOUR_JWT_TOKEN'
}

response = requests.delete(
    f'https://cis.kku.ac.th/api/classroom/comment/{comment_id}',
    headers=headers
)

if response.status_code == 200:
    print('ลบความคิดเห็นสำเร็จ')
```

---

## ตัวอย่างการใช้งานแบบครบวงจร (Complete Workflow)

### ตัวอย่าง 1: เข้าสู่ระบบและสร้างโพสต์

```javascript
// 1. เข้าสู่ระบบ
async function signInAndPost() {
  // Sign in
  const signInResponse = await fetch('https://cis.kku.ac.th/api/classroom/signin', {
    method: 'POST',
    headers: { 'x-api-key': 'YOUR_API_KEY', 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: 'myusername',
      password: 'mypassword'
    })
  });
  
  const { token } = await signInResponse.json();
  console.log('เข้าสู่ระบบสำเร็จ');
  
  // 2. สร้างโพสต์สถานะ
  const statusResponse = await fetch('https://cis.kku.ac.th/api/classroom/status', {
    method: 'POST',
    headers: {
      'x-api-key': 'YOUR_API_KEY',
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      content: 'สวัสดีทุกคน วันนี้อากาศดีมาก!'
    })
  });
  
  const newStatus = await statusResponse.json();
  console.log('สร้างโพสต์สำเร็จ ID:', newStatus.id);
  
  return { token, statusId: newStatus.id };
}
```

### ตัวอย่าง 2: ดูโพสต์และเพิ่มความคิดเห็น

```javascript
async function viewAndComment(token, statusId) {
  // 1. ดูโพสต์
  const statusResponse = await fetch(`https://cis.kku.ac.th/api/classroom/status/${statusId}`, {
    headers: {
      'x-api-key': 'YOUR_API_KEY',
      'Authorization': `Bearer ${token}`
    }
  });
  const status = await statusResponse.json();
  console.log('โพสต์:', status.content);
  
  // 2. กดไลค์
  await fetch('https://cis.kku.ac.th/api/classroom/like', {
    method: 'POST',
    headers: {
      'x-api-key': 'YOUR_API_KEY',
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ statusId })
  });
  console.log('กดไลค์สำเร็จ');
  
  // 3. เพิ่มความคิดเห็น
  const commentResponse = await fetch('https://cis.kku.ac.th/api/classroom/comment', {
    method: 'POST',
    headers: {
      'x-api-key': 'YOUR_API_KEY',
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      statusId,
      content: 'เห็นด้วยครับ!'
    })
  });
  
  const comment = await commentResponse.json();
  console.log('แสดงความคิดเห็นสำเร็จ');
}
```

### ตัวอย่าง 3: ลบโพสต์ (Python)

```python
import requests

class ClassroomAPI:
    def __init__(self, base_url='https://cis.kku.ac.th/api/classroom'):
        self.base_url = base_url
        self.token = None
    
    def sign_in(self, username, password):
        """เข้าสู่ระบบและเก็บ token"""
        response = requests.post(
            f'{self.base_url}/signin',
            headers={'x-api-key': 'YOUR_API_KEY'},
            json={'username': username, 'password': password}
        )
        data = response.json()
        self.token = data['token']
        return self.token
    
    def create_status(self, content):
        """สร้างโพสต์สถานะ"""
        headers = {
            'x-api-key': 'YOUR_API_KEY',
            'Authorization': f'Bearer {self.token}',
            'Content-Type': 'application/json'
        }
        response = requests.post(
            f'{self.base_url}/status',
            headers=headers,
            json={'content': content}
        )
        return response.json()
    
    def delete_status(self, status_id):
        """ลบโพสต์สถานะ"""
        headers = {
            'x-api-key': 'YOUR_API_KEY',
            'Authorization': f'Bearer {self.token}'
        }
        response = requests.delete(
            f'{self.base_url}/status/{status_id}',
            headers=headers
        )
        
        if response.status_code == 200:
            return True, response.json()
        else:
            return False, response.json()

# การใช้งาน
api = ClassroomAPI()
api.sign_in('myusername', 'mypassword')

# สร้างโพสต์
new_status = api.create_status('ทดสอบโพสต์')
print(f"สร้างโพสต์ ID: {new_status['id']}")

# ลบโพสต์
success, result = api.delete_status(new_status['id'])
if success:
    print('ลบโพสต์สำเร็จ')
else:
    print(f'ลบโพสต์ไม่สำเร็จ: {result}')
```

---

## การจัดการ Error (Error Handling)

### Response Codes ที่ควรรู้จัก

| Code | ความหมาย | การจัดการ |
|------|----------|-----------|
| 200 | สำเร็จ | ดำเนินการต่อได้ตามปกติ |
| 400 | Bad Request | ตรวจสอบข้อมูลที่ส่งไป |
| 401 | Unauthorized | ทำการ Sign In ใหม่ |
| 403 | Forbidden | ไม่มีสิทธิ์ในการทำรายการนี้ |
| 404 | Not Found | ไม่พบข้อมูลที่ต้องการ |
| 500 | Server Error | ติดต่อผู้ดูแลระบบ |

### ตัวอย่าง Error Handler

```javascript
async function apiRequest(url, options) {
  try {
    const response = await fetch(url, options);
    
    if (!response.ok) {
      const error = await response.json();
      
      switch (response.status) {
        case 400:
          throw new Error(`ข้อมูลไม่ถูกต้อง: ${error.error}`);
        case 401:
          throw new Error('กรุณาเข้าสู่ระบบใหม่');
        case 403:
          throw new Error('คุณไม่มีสิทธิ์ในการทำรายการนี้');
        case 404:
          throw new Error('ไม่พบข้อมูลที่ต้องการ');
        case 500:
          throw new Error('เกิดข้อผิดพลาดในระบบ กรุณาลองใหม่อีกครั้ง');
        default:
          throw new Error(`เกิดข้อผิดพลาด: ${error.error}`);
      }
    }
    
    return await response.json();
  } catch (error) {
    console.error('API Error:', error.message);
    throw error;
  }
}
```

---

## คำแนะนำและ Best Practices

### 1. การจัดการ Token
- เก็บ Token ไว้ใน Local Storage หรือ Session Storage
- ตรวจสอบอายุของ Token และทำการ Refresh เมื่อจำเป็น
- อย่าแชร์ Token ให้ผู้อื่น

### 2. การเรียก API
- ใช้ HTTPS เท่านั้น
- ตรวจสอบ Response Status Code ทุกครั้ง
- จัดการ Error อย่างเหมาะสม

### 3. ความปลอดภัย
- อย่า Hard-code Username/Password ในโค้ด
- ใช้ Environment Variables เก็บข้อมูลสำคัญ
- Validate ข้อมูลก่อนส่งไปยัง API

### 4. Performance
- ใช้ Pagination เมื่อดึงข้อมูลจำนวนมาก
- Cache ข้อมูลที่ไม่ได้เปลี่ยนแปลงบ่อย
- ใช้ Loading Indicator เมื่อรอ Response

---

## สรุป

API นี้มีฟีเจอร์หลักดังนี้:

1. **Authentication** - ระบบเข้าสู่ระบบด้วย API Key + JWT (ใช้ `x-api-key` และ `Authorization: Bearer ...`)
2. **Profile Management** - จัดการข้อมูลโปรไฟล์ผู้ใช้
3. **Data Management** - จัดการข้อมูลบริษัท โรงเรียน ครู และชั้นเรียน
4. **Social Features** - สร้าง/ดู/ลบโพสต์สถานะ, กดไลค์, แสดงความคิดเห็น

สำหรับการใช้งาน ให้เริ่มจากการ Sign In พร้อมส่ง `x-api-key` เพื่อรับ Token จากนั้นสำหรับทุกคำขอที่ต้องการ Authentication ให้นำทั้ง `x-api-key` และ `Authorization: Bearer <JWT>` ไปใส่ใน Header

หากมีข้อสงสัยหรือพบปัญหา สามารถติดต่อฝ่ายสนับสนุนได้ที่ support@example.com

---

**หมายเหตุ:** เอกสารนี้จัดทำขึ้นเพื่อการศึกษาและให้ AI สามารถเข้าใจและใช้งาน API ได้อย่างถูกต้อง กรุณาตรวจสอบเอกสาร API อย่างเป็นทางการเสมอสำหรับข้อมูลที่เป็นปัจจุบันที่สุด
