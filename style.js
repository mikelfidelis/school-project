const events = {
            '2024-10-3': { title: 'Inter-Faculty Debate & Quiz', date: 'October 3, 2024', description: 'Join the thrilling clash of wits where faculties compete in debates and quizzes.', image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/244e4985-3271-4669-9f86-acfedf5559b9.png' },
            '2024-10-8': { title: 'Labs and Project Presentations', date: 'October 8, 2024', description: 'Computer Science students present semester projects and lab results.', image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/f945066f-3264-4f26-a528-eaf7439922fc.png' },
            '2024-10-10': { title: 'Cultural Day Fashion Show', date: 'October 10, 2024', description: 'Celebrate diversity with fashion displays and traditional dances.', image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/b24dd339-86a4-4a71-885c-c302a1787ee2.png' },
            '2024-10-12': { title: 'Guest Lecture on AI Ethics', date: 'October 12, 2024', description: 'Industry expert discusses ethical AI practices in technology.', image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/d0dd72e2-ed22-4ca1-8587-3e543bc05bd6.png' },
            '2024-10-15': { title: 'Health Awareness Campaign', date: 'October 15, 2024', description: 'Free checkups, vaccinations, and wellness workshops.', image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/21735940-6769-4524-91a1-d9dca5fef6e5.png' },
            '2024-10-20': { title: 'Student Union Elections', date: 'October 20, 2024', description: 'Vote for leaders in a democratic campus election.', image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/e500a739-be35-47e6-bde0-37a7e50e6abf.png' },
            '2024-10-22': { title: 'Sports Competition Day', date: 'October 22, 2024', description: 'Football, basketball, and relay races across campuses.', image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/5dac98b8-0376-42ce-a4e4-800a1d72c4ae.png' },
            '2024-10-25': { title: 'Art Exhibition Opening', date: 'October 25, 2024', description: 'Students showcase paintings, sculptures, and digital art.', image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/0699fc93-cb39-424c-9075-dab3369854fa.png' },
            '2024-10-28': { title: 'Mid-Semester Exam Week', date: 'October 28-31, 2024', description: 'Exams for second-semester courses begin.', image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/e7fbd766-7dae-4d2b-b46a-990615f4ca5c.png' },
            '2024-10-30': { title: 'Award Ceremony', date: 'October 30, 2024', description: 'Recognizing achievements in academics, sports, and leadership.', image: 'https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/dee561ac-b6e9-49a0-a747-e55cec830c9c.png' }
        };

        let currentDate = new Date('2024-10-01'); 

        function renderCalendar() {
            const month = currentDate.getMonth();
            const year = currentDate.getFullYear();
            document.getElementById('monthYear').textContent = `${currentDate.toLocaleString('default', { month: 'long' })} ${year}`;

            const firstDay = new Date(year, month, 1).getDay();
            const lastDate = new Date(year, month + 1, 0).getDate();

            const calendarDays = document.getElementById('calendarDays');
            calendarDays.innerHTML = '';
            for (let i = 0; i < firstDay; i++) {
                const dayDiv = document.createElement('div');
                dayDiv.className = 'calendar-day h-12';
                calendarDays.appendChild(dayDiv);
            }
            for (let day = 1; day <= lastDate; day++) {
                const dateKey = `${year}-${month + 1}-${day}`;
                const dayDiv = document.createElement('div');
                dayDiv.className = 'calendar-day h-12 p-1 text-center';
                dayDiv.textContent = day;
                if (events[dateKey]) {
                    dayDiv.classList.add('has-event');
                    dayDiv.onclick = () => showEvent(events[dateKey]);
                }
                calendarDays.appendChild(dayDiv);
            }
        }

        function prevMonth() {
            currentDate.setMonth(currentDate.getMonth() - 1);
            renderCalendar();
        }

        function nextMonth() {
            currentDate.setMonth(currentDate.getMonth() + 1);
            renderCalendar();
        }

        function showEvent(event) {
            document.getElementById('eventTitle').textContent = event.title;
            document.getElementById('eventDate').textContent = event.date;
            document.getElementById('eventDescription').textContent = event.description;
            document.getElementById('eventImage').src = event.image;
            document.getElementById('eventModal').classList.add('show');
        }

        function closeModal() {
            document.getElementById('eventModal').classList.remove('show');
        }

        document.addEventListener('DOMContentLoaded', renderCalendar);

        function toggleSidebar() {
            document.querySelector('.sidebar').classList.toggle('open');
        }

        function toggleFaq(element) {
            const item = element.parentElement;
            item.classList.toggle('open');
            const icon = element.querySelector('span:last-child');
            icon.textContent = item.classList.contains('open') ? '-' : '+';
        }

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
                if (window.innerWidth <= 768) {
                    document.querySelector('.sidebar').classList.remove('open');
                }
            });
        });
