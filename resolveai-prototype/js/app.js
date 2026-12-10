
// =====================================
// ResolveAI - Application Navigation
// =====================================
console.log("ResolveAI JavaScript loaded");
// Select application elements
const navigationLinks = document.querySelectorAll(".nav-link");
const pageTitle = document.getElementById("page-title");
const pageContent = document.getElementById("page-content");

// Page templates
const pages = {
    dashboard: `
        <div class="page-heading">
            <div>
                <h1>Welcome back, Jordan</h1>
                <p>Here's what's happening with your support team today.</p>
            </div>
            <button class="primary-button" id="create-ticket-btn">
                + Create Ticket
            </button>
        </div>

        <div class="dashboard-grid">
            <div class="stat-card">
                <p>Total Tickets</p>
                <h2>248</h2>
                <span>All support requests</span>
            </div>
            <div class="stat-card">
                <p>Open Tickets</p>
                <h2>42</h2>
                <span>Awaiting action</span>
            </div>
            <div class="stat-card">
                <p>In Progress</p>
                <h2>68</h2>
                <span>Currently being handled</span>
            </div>
            <div class="stat-card">
                <p>Resolved</p>
                <h2>120</h2>
                <span>Successfully addressed</span>
            </div>
        </div>

        <div class="dashboard-section">
            <div class="section-heading">
                <h2>Ticket Status Overview</h2>
            </div>
            <div class="status-grid">
                <div class="status-item">
                    <span><i class="status-indicator status-open"></i>Open</span>
                    <strong>42</strong>
                </div>
                <div class="status-item">
                    <span><i class="status-indicator status-progress"></i>In Progress</span>
                    <strong>68</strong>
                </div>
                <div class="status-item">
                    <span><i class="status-indicator status-pending"></i>Pending</span>
                    <strong>18</strong>
                </div>
                <div class="status-item">
                    <span><i class="status-indicator status-resolved"></i>Resolved</span>
                    <strong>120</strong>
                </div>
            </div>
        </div>

        <div class="dashboard-section">
            <div class="section-heading">
                <h2>Priority Distribution</h2>
            </div>
            <div class="priority-list">
                <div class="priority-row">
                    <span>Urgent</span>
                    <div class="priority-bar">
                        <div class="priority-fill priority-urgent" style="width:15%"></div>
                    </div>
                    <strong>12</strong>
                </div>
                <div class="priority-row">
                    <span>High</span>
                    <div class="priority-bar">
                        <div class="priority-fill priority-high" style="width:35%"></div>
                    </div>
                    <strong>35</strong>
                </div>
                <div class="priority-row">
                    <span>Medium</span>
                    <div class="priority-bar">
                        <div class="priority-fill priority-medium" style="width:75%"></div>
                    </div>
                    <strong>75</strong>
                </div>
                <div class="priority-row">
                    <span>Low</span>
                    <div class="priority-bar">
                        <div class="priority-fill priority-low" style="width:50%"></div>
                    </div>
                    <strong>50</strong>
                </div>
            </div>
        </div>

        <div class="dashboard-section">
            <div class="section-heading">
                <h2>Recent Tickets</h2>
                <a href="#" id="view-all-tickets">View all</a>
            </div>
            <div class="table-wrapper">
                <table class="ticket-table">
                    <thead>
                        <tr>
                            <th>Ticket ID</th>
                            <th>Subject</th>
                            <th>Customer</th>
                            <th>Assignee</th>
                            <th>Priority</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td class="ticket-id">#1042</td>
                            <td>Unable to access account</td>
                            <td>Alex Morgan</td>
                            <td>Sarah Lee</td>
                            <td><span class="badge badge-urgent">Urgent</span></td>
                            <td><span class="badge badge-open">Open</span></td>
                        </tr>
                        <tr>
                            <td class="ticket-id">#1041</td>
                            <td>Billing inquiry</td>
                            <td>Chris Taylor</td>
                            <td>James Wilson</td>
                            <td><span class="badge badge-medium">Medium</span></td>
                            <td><span class="badge badge-pending">Pending</span></td>
                        </tr>
                        <tr>
                            <td class="ticket-id">#1040</td>
                            <td>API integration error</td>
                            <td>Maria Garcia</td>
                            <td>Sarah Lee</td>
                            <td><span class="badge badge-high">High</span></td>
                            <td><span class="badge badge-progress">In Progress</span></td>
                        </tr>
                        <tr>
                            <td class="ticket-id">#1039</td>
                            <td>Update account details</td>
                            <td>David Brown</td>
                            <td>Emma Clark</td>
                            <td><span class="badge badge-low">Low</span></td>
                            <td><span class="badge badge-resolved">Resolved</span></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    `,

   
tickets: `
    <div class="page-heading">
        <div>
            <h1>Tickets</h1>
            <p>View and manage customer support requests.</p>
        </div>
        <button class="primary-button" id="create-ticket-btn">
            + Create Ticket
        </button>
    </div>

    <div class="ticket-toolbar">
        <div class="ticket-search">
            <input
                type="search"
                id="ticket-search"
                placeholder="Search tickets..."
                aria-label="Search tickets"
            >
        </div>

        <div class="ticket-filters">
            <select id="status-filter" aria-label="Filter by status">
                <option value="All">All statuses</option>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Pending">Pending</option>
                <option value="Resolved">Resolved</option>
            </select>

            <select id="priority-filter" aria-label="Filter by priority">
                <option value="All">All priorities</option>
                <option value="Urgent">Urgent</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
            </select>
        </div>
    </div>

    <div class="dashboard-section tickets-section">
        <div class="section-heading">
            <h2>All Tickets</h2>
            <span id="ticket-count">0 tickets</span>
        </div>

        <div class="table-wrapper">
            <table class="ticket-table">
                <thead>
                    <tr>
                        <th>Ticket ID</th>
                        <th>Subject</th>
                        <th>Customer</th>
                        <th>Assignee</th>
                        <th>Priority</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody id="tickets-table-body"></tbody>
            </table>
        </div>
    </div>
`,
};

const ticketRecords = [
    {
        id: "1042",
        subject: "Unable to access account",
        customer: "Alex Morgan",
        assignee: "Sarah Lee",
        priority: "Urgent",
        status: "Open"
    },
    {
        id: "1041",
        subject: "Billing inquiry",
        customer: "Chris Taylor",
        assignee: "James Wilson",
        priority: "Medium",
        status: "Pending"
    },
    {
        id: "1040",
        subject: "API integration error",
        customer: "Maria Garcia",
        assignee: "Sarah Lee",
        priority: "High",
        status: "In Progress"
    },
    {
        id: "1039",
        subject: "Update account details",
        customer: "David Brown",
        assignee: "Emma Clark",
        priority: "Low",
        status: "Resolved"
    },
    {
        id: "1038",
        subject: "Password reset request",
        customer: "Olivia Martin",
        assignee: "James Wilson",
        priority: "Medium",
        status: "Open"
    },
    {
        id: "1037",
        subject: "Payment processing failure",
        customer: "Noah Wilson",
        assignee: "Emma Clark",
        priority: "Urgent",
        status: "In Progress"
    }
];


// =====================================
// Navigate between pages
// =====================================

function navigateToPage(pageName) {
    if (!pages[pageName]) return;

    pageContent.innerHTML = pages[pageName];

    pageTitle.textContent =
        pageName.charAt(0).toUpperCase() + pageName.slice(1);

    navigationLinks.forEach(link => {
        link.classList.remove("active");

        if (link.dataset.page === pageName) {
            link.classList.add("active");
        }
    });

    setupCreateTicketButton();
    setupTicketsPage();

    const viewAllButton =
        document.getElementById("view-all-tickets");

    if (viewAllButton) {
        viewAllButton.addEventListener("click", event => {
            event.preventDefault();
            navigateToPage("tickets");
        });
    }
}

// =====================================
// Handle navigation clicks
// =====================================

navigationLinks.forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        navigateToPage(link.dataset.page);
    });
});

// =====================================
// Create Ticket button
// =====================================

function setupCreateTicketButton() {
    const createButton =
        document.getElementById("create-ticket-btn");

    if (createButton) {
        createButton.addEventListener("click", () => {
            alert("Ticket creation form will be implemented in a later step.");
        });
    }
}

// =====================================
// Tickets Page
// =====================================

function setupTicketsPage() {
    const searchInput = document.getElementById("ticket-search");
    const statusFilter = document.getElementById("status-filter");
    const priorityFilter = document.getElementById("priority-filter");
    const tableBody = document.getElementById("tickets-table-body");
    const ticketCount = document.getElementById("ticket-count");

    if (!searchInput || !statusFilter || !priorityFilter || !tableBody) {
        return;
    }

    function renderTickets() {
        const searchTerm = searchInput.value.toLowerCase();
        const selectedStatus = statusFilter.value;
        const selectedPriority = priorityFilter.value;

        const filteredTickets = ticketRecords.filter(ticket => {
            const matchesSearch = [
                ticket.id,
                ticket.subject,
                ticket.customer,
                ticket.assignee
            ].some(value =>
                value.toLowerCase().includes(searchTerm)
            );

            const matchesStatus =
                selectedStatus === "All" ||
                ticket.status === selectedStatus;

            const matchesPriority =
                selectedPriority === "All" ||
                ticket.priority === selectedPriority;

            return matchesSearch && matchesStatus && matchesPriority;
        });

        ticketCount.textContent =
            `${filteredTickets.length} ${
                filteredTickets.length === 1 ? "ticket" : "tickets"
            }`;

        if (filteredTickets.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="6" class="empty-state">
                        No tickets match your search or filters.
                    </td>
                </tr>
            `;
            return;
        }

        tableBody.innerHTML = filteredTickets.map(ticket => {
            const statusClass = {
                "Open": "badge-open",
                "In Progress": "badge-progress",
                "Pending": "badge-pending",
                "Resolved": "badge-resolved"
            }[ticket.status];

            const priorityClass = {
                "Urgent": "badge-urgent",
                "High": "badge-high",
                "Medium": "badge-medium",
                "Low": "badge-low"
            }[ticket.priority];

            return `
                <tr>
                    <td>
                        <button
                            class="ticket-id ticket-id-link"
                            data-ticket-id="${ticket.id}"
                        >
                            #${ticket.id}
                        </button>
                    </td>
                    <td>${ticket.subject}</td>
                    <td>${ticket.customer}</td>
                    <td>${ticket.assignee}</td>
                    <td>
                        <span class="badge ${priorityClass}">
                            ${ticket.priority}
                        </span>
                    </td>
                    <td>
                        <span class="badge ${statusClass}">
                            ${ticket.status}
                        </span>
                    </td>
                </tr>
            `;
        }).join("");
    }

    searchInput.addEventListener("input", renderTickets);
    statusFilter.addEventListener("change", renderTickets);
    priorityFilter.addEventListener("change", renderTickets);

    renderTickets();

    // Open Ticket Details when a ticket ID is clicked
    tableBody.addEventListener("click", event => {
        const ticketButton = event.target.closest("[data-ticket-id]");

        if (ticketButton) {
            renderTicketDetails(ticketButton.dataset.ticketId);
        }
    });
}

// =====================================
// Ticket Details
// =====================================

function renderTicketDetails(ticketId) {
    const ticket = ticketRecords.find(
        item => item.id === ticketId
    );

    if (!ticket) return;

    pageTitle.textContent = `Ticket #${ticket.id}`;

    navigationLinks.forEach(link => {
        link.classList.toggle(
            "active",
            link.dataset.page === "tickets"
        );
    });

    const statusOptions = [
        "Open",
        "In Progress",
        "Pending",
        "Resolved"
    ];

    const priorityOptions = [
        "Low",
        "Medium",
        "High",
        "Urgent"
    ];

    const assigneeOptions = [
        "Sarah Lee",
        "James Wilson",
        "Emma Clark"
    ];

    const statusClass = {
        "Open": "badge-open",
        "In Progress": "badge-progress",
        "Pending": "badge-pending",
        "Resolved": "badge-resolved"
    }[ticket.status];

    pageContent.innerHTML = `
        <div class="page-heading">
            <div>
                <h1>Ticket #${ticket.id}</h1>
                <p>Review ticket information and update its details.</p>
            </div>
            <button class="secondary-button" id="back-to-tickets">
                Back to Tickets
            </button>
        </div>

        <div class="dashboard-section ticket-details-section">
            <div class="section-heading">
                <h2>${ticket.subject}</h2>
                <span class="badge ${statusClass}">
                    ${ticket.status}
                </span>
            </div>

            <div class="ticket-information">
                <div>
                    <span>Ticket ID</span>
                    <strong>#${ticket.id}</strong>
                </div>
                <div>
                    <span>Customer</span>
                    <strong>${ticket.customer}</strong>
                </div>
                <div>
                    <span>Current assignee</span>
                    <strong>${ticket.assignee}</strong>
                </div>
                <div>
                    <span>Current priority</span>
                    <strong>${ticket.priority}</strong>
                </div>
            </div>
        </div>

        <div class="dashboard-section ticket-details-section">
            <div class="section-heading">
                <h2>Manage Ticket</h2>
            </div>

            <div class="ticket-edit-form">
                <div class="ticket-field">
                    <label for="ticket-assignee">Assignee</label>
                    <select id="ticket-assignee">
                        ${assigneeOptions.map(name => `
                            <option value="${name}"
                                ${ticket.assignee === name ? "selected" : ""}>
                                ${name}
                            </option>
                        `).join("")}
                    </select>
                </div>

                <div class="ticket-field">
                    <label for="ticket-priority">Priority</label>
                    <select id="ticket-priority">
                        ${priorityOptions.map(priority => `
                            <option value="${priority}"
                                ${ticket.priority === priority ? "selected" : ""}>
                                ${priority}
                            </option>
                        `).join("")}
                    </select>
                </div>

                <div class="ticket-field">
                    <label for="ticket-status">Status</label>
                    <select
                        id="ticket-status"
                        ${ticket.status === "Resolved" ? "disabled" : ""}
                    >
                        ${statusOptions.map(status => `
                            <option value="${status}"
                                ${ticket.status === status ? "selected" : ""}>
                                ${status}
                            </option>
                        `).join("")}
                    </select>

                    ${ticket.status === "Resolved" ? `
                        <small>
                            Resolved tickets cannot be reopened.
                            Create a new ticket for a new issue.
                        </small>
                    ` : ""}
                </div>
            </div>

            <button class="primary-button" id="save-ticket-changes">
                Save Changes
            </button>

            <p
                id="ticket-save-message"
                class="save-message"
                aria-live="polite"
            ></p>
        </div>

<div class="dashboard-section ai-response-section">
    <div class="section-heading">
        <h2>AI Response Assistant</h2>
        <span class="badge badge-pending">Review required</span>
    </div>

    <div class="customer-message">
        <h3>Customer Message</h3>
        <p>
            Hello, I am unable to access my account.
            I have tried resetting my password, but I still
            cannot log in. Could you please help?
        </p>
    </div>

    <div class="ai-draft">
        <div class="ai-draft-heading">
            <h3>AI-Generated Draft</h3>
            <span>Sample AI suggestion</span>
        </div>

        <textarea
            id="ai-response-text"
            rows="6"
        >Hello,

Thank you for contacting our support team. I'm sorry you're having trouble accessing your account.

Since resetting your password hasn't resolved the issue, we recommend checking whether your account is temporarily locked. If the problem continues, please let us know so our support team can investigate further.

Thank you for your patience.</textarea>

        <p class="ai-disclaimer">
            Review and edit this suggested response before approving it.
        </p>

        <div class="ai-response-actions">
            <button class="primary-button" id="approve-ai-response">
                Approve Response
            </button>

            <button class="secondary-button" id="send-ai-response" disabled>
                Send Response
            </button>
        </div>

        <p id="ai-response-message" class="save-message" aria-live="polite"></p>
    </div>
</div>

    `;

    document.getElementById("back-to-tickets")
        .addEventListener("click", () => {
            navigateToPage("tickets");
        });

    document.getElementById("save-ticket-changes")
        .addEventListener("click", () => {
            ticket.assignee =
                document.getElementById("ticket-assignee").value;

            ticket.priority =
                document.getElementById("ticket-priority").value;

            if (ticket.status !== "Resolved") {
                ticket.status =
                    document.getElementById("ticket-status").value;
            }

            renderTicketDetails(ticketId);

            document.getElementById("ticket-save-message")
                .textContent = "Ticket changes updated successfully.";
        });
      
    // =====================================
    // AI Response Approval Workflow
    // =====================================

    const aiResponseText =
        document.getElementById("ai-response-text");

    const approveButton =
        document.getElementById("approve-ai-response");

    const sendButton =
        document.getElementById("send-ai-response");

    const aiMessage =
        document.getElementById("ai-response-message");

    let responseApproved = false;

    // Approve the edited AI response
    approveButton.addEventListener("click", () => {
        if (!aiResponseText.value.trim()) {
            aiMessage.textContent =
                "Please enter a response before approving.";

            return;
        }

        responseApproved = true;

        sendButton.disabled = false;
        approveButton.disabled = true;

        aiMessage.textContent =
            "Response approved. You can now send it.";
    });

    // Simulate sending the approved response
    sendButton.addEventListener("click", () => {
        if (!responseApproved) return;

        sendButton.disabled = true;

        aiMessage.textContent =
            "Response sent successfully (demo only).";
    });

    // Editing after approval requires another review
    aiResponseText.addEventListener("input", () => {
        if (responseApproved) {
            responseApproved = false;

            sendButton.disabled = true;
            approveButton.disabled = false;

            aiMessage.textContent =
                "Response edited. Please review and approve it again.";
        }
    });
  
}

// =====================================
// Initialize the application
// =====================================

setupCreateTicketButton();
