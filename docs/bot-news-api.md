curl -X POST "http://127.0.0.1:8000/api/v1/bot/news" \
  -H "X-BOT-KEY: test" \
  -H "Accept: application/json" \
  -H "Content-Type: application/json" \
  -d '{
    "category_id": 1,
    "title": "Thông báo bảo trì hệ thống",
    "excerpt": "Hệ thống sẽ bảo trì vào 22h tối nay.",
    "content": "Chi tiết nội dung bảo trì...",
    "status": "published"
  }'
