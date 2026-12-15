# Week 1 Test Notes

Tested on: Chrome, desktop size and mobile size (iPhone SE, 375px)

## Results

| Project | Desktop | Mobile |
|---|---|---|
| Public Website | OK | OK |
| User Panel | OK | OK |
| Web Admin | OK | OK (after fix) |
| Backend `/api/health` | OK | - |

## What was tested

- All 3 React projects run without errors (`npm run dev`)
- Django runs without errors (`python manage.py runserver`)
- `/api/health` returns `{"status": "ok"}`
- Public Website: "Backend status: ok" shows, Contact Us pop-up opens and closes
- User Panel: Fake Login shows the protected page, Logout hides it
- Web Admin: Save opens "Are you sure?", Yes and No both close it
- Error case: with the backend stopped, Public Website shows "Backend status: not connected"
## Bugs found

1. Web Admin: sidebar too wide on mobile, form was cut off
2. Web Admin: title and "Admin" touching in the top bar

## Bugs fixed

1. Sidebar made narrower on mobile (`w-40 md:w-56`)
2. Added gap and smaller text in the top bar
3. Reduced form padding on mobile

## Open bugs

None.