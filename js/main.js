/**
 * Default Status
 */
let allIssueData = [];


/*
* Fetch all API issues data
*/

async function getIssuesData() {
    manageSpinner(true);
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

// Loading spinner

const manageSpinner = (status) => {
    if(status == true){
        document.getElementById('lodingSpinner').classList.remove('hidden');
        document.getElementById('issus-container').classList.add('hidden');
    }else{
        document.getElementById('issus-container').classList.remove('hidden');
        document.getElementById('lodingSpinner').classList.add('hidden');
    }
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
               <div id="add-border" onclick="showIssueDetails(${issue.id})" class="p-8 shadow-xl rounded-md space-y-6 ">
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
                        <p class="text-neutral-500">${issue.author}</p>
                        <p class="text-neutral-500">${issue.createdAt}</p>
                    </div>
                </div> 
            `
            issueContainer.appendChild(createIssueDiv)
            manageSpinner(false);
       
        const borderDivId = document.querySelectorAll('#add-border');
        if(issue.status === "open"){
            borderDivId.forEach(element => {
                element.classList.add('border-open')
                element.classList.remove('border-closed')
            });
        }else if(issue.status === "closed"){
            borderDivId.forEach(element => {
                element.classList.add('border-closed')
                element.classList.remove('border-open')
            });
        }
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
                <h3 class="text-[1.5rem] font-semibold">${getData.title}</h3>
                <div class="flex items-center gap-2">
                    <span class="bg-green-200 px-4 py-1 rounded-full text-green-500">${getData.status}</span>
                    <span class="text-neutral-500">Opened by Fahim Ahmed</span>
                    <span class="text-neutral-500">${getData.updatedAt}</span>
                </div>
                <div>
                    ${createBugItems(getData.labels)}
                </div>
                    <p class="text-[1rem] text-gray-400">${getData.description}</p>
                    <div class="space-y-3 flex justify-between">
                        <div>
                            <p class="text-neutral-500">Assign By:</p>
                        <p class="font-bold">${getData.assignee}</p>
                        </div>
                        <div>
                        <p class="text-neutral-500">Priority:</p>
                        <p class="bg-red-200 px-4 py-1 rounded-full text-red-500">${getData.priority}</p>
                        </div>
                    </div>
                <form method="dialog">
                    <!-- if there is a button in form, it will close the modal -->
                    <button class="btn btn-primary outline-0">Close</button>
                </form>
    `;

    document.getElementById('word_modal').showModal()
}

// Filter Issue data

function loadToggleBtn(type, element) {
    if (type === 'all') {
        loadIssueData(allIssueData.data)
        manageSpinner(false);
        activeTab(element)
    } else {
        const filterIssue = allIssueData.data.filter(issue => issue.status === type);
        loadIssueData(filterIssue)
        manageSpinner(false);
        activeTab(element)
    }
}


// Search issue here

document.getElementById('search-issue').addEventListener('click', () => {
    const inputVal = document.getElementById('input-search').value;
    const finalInpuVal = inputVal.trim().toLowerCase();

    
    fetch('https://phi-lab-server.vercel.app/api/v1/lab/issues/')
    .then((res) => res.json())
    .then((data) => {
        const allowData = data.data;
        const filterWord = allowData.filter((world) => world.description.toLowerCase().includes(finalInpuVal))
        loadIssueData(filterWord)
    })
})


getIssuesData()