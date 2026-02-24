// hide all sections > show only selected
function showOnly(sectionId, buttonId) {
    const available = document.getElementById('available-job');
    const interview = document.getElementById('interview-job');
    const rejected = document.getElementById('rejected-job');
    const noJob = document.getElementById('no-job');

    // hide all sections
    available.classList.add('hidden');
    interview.classList.add('hidden');
    rejected.classList.add('hidden');
    noJob.classList.add('hidden');

    // show selected section
    if (sectionId === 'all') {
        available.classList.remove('hidden');
        document.getElementById('jobCounter').innerText = totalJob + " Jobs";
    } else {
        document.getElementById(sectionId).classList.remove('hidden');   

        let count = sectionId === 'interview-job' ? interviewCount : rejectedCount;
        document.getElementById('jobCounter').innerText = count + " of " + totalJob + " Jobs";

        // যদি container খালি হয় no-job দেখাও
        const container = document.getElementById(sectionId);   
        if (container.children.length === 0) {
            noJob.classList.remove('hidden');
        }
    }

    // ===== Button Color Change =====          
    const buttons = ['allBtn', 'interviewBtn', 'rejectBtn'];     
    buttons.forEach(id => {
        const btn = document.getElementById(id);       
        btn.classList.remove('bg-blue-600','text-white');  
        btn.classList.add('bg-gray-200','text-black');
    });

    // clicked button ke blue koro
    const activeBtn = document.getElementById(buttonId);
    activeBtn.classList.remove('bg-gray-200','text-black');
    activeBtn.classList.add('bg-blue-600','text-white');
}