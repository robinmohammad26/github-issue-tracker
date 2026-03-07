/*
    Selected tab section
*/

const all = document.getElementById('all');
const openbtn = document.getElementById('open');
const closed = document.getElementById('closed');


document.getElementById('tabSection').addEventListener('click', (event) => {
    if (event.target.classList.contains('btn')) {
        const currentItem = event.target;
        all.classList.remove('btn-primary')
        openbtn.classList.remove('btn-primary')
        closed.classList.remove('btn-primary')

        if (currentItem == all) {
            all.classList.add('btn-primary')
        } else if (currentItem == openbtn) {
            all.classList.remove('btn-primary')
            openbtn.classList.add('btn-primary')
        } else if (currentItem == closed) {
            all.classList.remove('btn-primary')
            openbtn.classList.remove('btn-primary')
            closed.classList.add('btn-primary')
        }

    }
})


/*
* Fetch all API issues data
*/

const getIssuesData = () => {
    const getIssue = fetch('https://phi-lab-server.vercel.app/api/v1/lab/issues')
        .then((res) => res.json())
        .then((data) => loadIssueData(data.data))
}

/*
* Create Bug items
*/ 

const createBugItems = (arrgs) => {
    const htmlBugElm = arrgs.map((elm) => `<span class="bg-red-100 px-4 py-1 rounded-full text-red-500 border-red-500 border">${elm}</span>`)
    return htmlBugElm.join(" ")
}

// Load Issues in html

const loadIssueData = (issues) => {
    const issueContainer = document.getElementById('issus-container');
    const totalIssues = document.getElementById('totalIssues');
    totalIssues.innerText = issues.length+" Issues"
    issueContainer.innerHTML = '';

    
    for (issue of issues) {
        const createIssueDiv = document.createElement('div');
        createIssueDiv.innerHTML = `
           <div class="p-8 shadow-xl rounded-md space-y-6 border-t-green-500 border-t-4">
                <div class="flex justify-between">
                    <img src="./assets/Open-Status.png" alt="">
                    <span class="bg-red-200 px-4 py-1 rounded-full text-red-600">${issue.priority}</span>
                </div>
                <h3 class="text-[1.5rem] font-semibold">${issue.title}</h3>
                <p class="text-[1rem] text-gray-400">${issue.description}</p>
                <div>

                    ${createBugItems(issue.labels)}
                    
                </div>
                <hr class="w-full text-gray-300">
                <div class="space-y-3">
                    <p class="text-neutral-300">${issue.author}</p>
                    <p class="text-neutral-300">${issue.createdAt}</p>
                </div>
            </div> 
        `

        issueContainer.appendChild(createIssueDiv)
    }
}

getIssuesData()