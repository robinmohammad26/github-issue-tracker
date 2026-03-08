/**
 * Default Status
 */
let allIssueData = [];


/*
* Fetch all API issues data
*/

async function getIssuesData() {
    const getIssue = await fetch('https://phi-lab-server.vercel.app/api/v1/lab/issues');
    const datas = await getIssue.json();
    allIssueData = datas;
    loadIssueData(allIssueData.data);
}

/**
 * Create Active class
 */

const activeTab = (elm) => {
    const allTab = document.querySelectorAll('.active');
    allTab.forEach(tab => {
        tab.classList.remove('btn-primary')
    })

    elm.classList.add("btn-primary")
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
    totalIssues.innerText = issues.length + " Issues"
    issueContainer.innerHTML = '';

    issues.forEach(issue => {

        const createIssueDiv = document.createElement('div');
        createIssueDiv.innerHTML = `
               <div onclick="showIssueDetails(${issue.id})" class="p-8 shadow-xl rounded-md space-y-6 border-t-green-500 border-t-4">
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
    });

}


// Show Single Issue Details

const showIssueDetails = (id) => {
    const detailsIssue = fetch(`https://phi-lab-server.vercel.app/api/v1/lab/issue/${id}`)
        .then((details) => details.json())
        .then((getData) => showDetails(getData.data))
}

const showDetails = (getData) => {
    const detailsModal = document.getElementById('issue-del-container');
    detailsModal.innerHTML = `
                    <div class="flex justify-between">
                        <img src="./assets/Open-Status.png" alt="">
                        <span class="bg-red-200 px-4 py-1 rounded-full text-red-600">${getData.priority}</span>
                    </div>
                    <h3 class="text-[1.5rem] font-semibold">${getData.title}</h3>
                    <p class="text-[1rem] text-gray-400">${getData.description}</p>
                    <div>
    
                        ${createBugItems(getData.labels)}
                        
                    </div>
                    <hr class="w-full text-gray-300">
                    <div class="space-y-3">
                        <p class="text-neutral-300">${getData.author}</p>
                        <p class="text-neutral-300">${getData.createdAt}</p>
                    </div>
                <form method="dialog">
                    <!-- if there is a button in form, it will close the modal -->
                    <button class="btn">Close</button>
                </form>
    `;

    document.getElementById('word_modal').showModal()
}

// Filter Issue data

function loadToggleBtn(type, element) {
    if (type === 'all') {
        loadIssueData(allIssueData.data)
        activeTab(element)
    } else {
        const filterIssue = allIssueData.data.filter(issue => issue.status === type);
        loadIssueData(filterIssue)
        activeTab(element)
    }
}


getIssuesData()