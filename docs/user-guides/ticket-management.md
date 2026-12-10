# Ticket Management Guide

## Introduction

### Purpose

This guide explains how to manage customer support tickets in ResolveAI.

### Audience

This guide is intended for the following users:

- **Administrators:** Manage tickets and oversee ticket-management activities.
- **Managers:** Assign tickets, manage priorities, and monitor ticket progress.
- **Agents:** Investigate assigned tickets, communicate with customers, and resolve support requests.

### Prerequisites

Before managing tickets, ensure that:

- You have an active ResolveAI account.
- You can sign in to ResolveAI.
- Your account has the appropriate permissions.

### Scope

This guide covers:

- Accessing and navigating the Tickets module.
- Viewing ticket information.
- Creating tickets manually.
- Assigning and reassigning tickets.
- Managing ticket priorities and statuses.
- Responding to customer inquiries.
- Using AI-assisted responses.
- Resolving tickets.

## Understanding Tickets

### What Is a Ticket?

A ticket is a record of a customer support request or issue submitted to the support team. ResolveAI uses tickets to organize customer inquiries, track investigation progress, manage assignments, and document resolutions.

Each ticket represents an individual support request and contains information that helps the support team investigate and resolve the issue.

Tickets can be created in two ways:

- **Manual creation:** An authorized internal user creates a ticket directly in ResolveAI.
- **Customer submission:** A customer submits a support request through the customer-facing ticket submission form.

Each ticket receives a unique system-generated identifier.

### Ticket Lifecycle

A ticket moves through different statuses as the support team works on the customer's request.

The standard ticket lifecycle includes the following statuses:

- **Open:** The ticket has been created and is awaiting investigation or action.
- **In Progress:** An Agent is actively investigating or working on the issue.
- **Pending:** The Agent is waiting for a response or additional information from the customer.
- **Resolved:** The issue has been addressed, and the ticket is considered complete.

A typical ticket follows this workflow:

1. A customer submits a support request, or an internal user creates a ticket manually.
2. ResolveAI creates the ticket with the Open status.
3. The support team reviews the ticket and assigns it to an Agent.
4. The Agent changes the status to In Progress and investigates the issue.
5. If additional information is required, the Agent changes the status to Pending.
6. When the customer responds, the ticket returns to In Progress.
7. After addressing the issue, the Agent changes the status to Resolved.

**Important:** Resolved tickets cannot be reopened. If a customer reports a new issue after resolution, create a new ticket.

### Ticket Statuses

Ticket statuses indicate the current stage of a support request.

| Status | Description |
|---|---|
| Open | The ticket has been created and is awaiting investigation or action. |
| In Progress | An Agent is actively working on the ticket. |
| Pending | The Agent is waiting for additional information from the customer. |
| Resolved | The issue has been addressed, and no further action is required on the ticket. |

**When to use each status:**

- Select **Open** when a ticket is first created.
- Select **In Progress** when an Agent begins investigating the issue.
- Select **Pending** when the Agent needs additional information from the customer.
- Select **Resolved** when the issue has been addressed.

When a customer responds to a Pending ticket, the ticket returns to In Progress so the Agent can continue the investigation.

### Ticket Priorities

Priority indicates the urgency of a customer support request. It helps the support team determine which tickets require attention first.

ResolveAI supports four priority levels:

| Priority | Description |
|---|---|
| Low | The issue has minimal impact and does not require immediate attention. |
| Medium | The issue requires attention as part of regular support operations. |
| High | The issue significantly affects the customer's work and requires prompt attention. |
| Urgent | The issue requires immediate attention because of its critical impact. |

New tickets receive Medium priority by default.

Authorized users can update a ticket's priority as needed based on the issue's impact and urgency.

**Note:** Priority and status represent different aspects of a ticket. Priority indicates urgency, while status indicates progress.

### Ticket Information

Each ticket contains information that helps the support team understand and manage the customer's request.

The following information is associated with a ticket:

| Field | Description |
|---|---|
| Ticket ID | A unique system-generated identifier for the ticket. |
| Subject | A brief summary of the customer's issue or request. |
| Description | Details about the issue or support request. |
| Customer | The customer who submitted the request. |
| Assignee | The Agent responsible for handling the ticket. |
| Status | The current stage of the ticket lifecycle. |
| Priority | The urgency level assigned to the ticket. |
| Created date | The date and time when the ticket was created. |

The availability and presentation of ticket information may depend on the user's role and permissions.

### Ticket Assignment

Each ticket can have one assigned Agent at a time.

Assignment identifies the Agent responsible for investigating the issue, communicating with the customer, and working toward resolution.

Administrators and Managers can assign or reassign tickets.

Agents work on tickets assigned to them.

**Note:** Reassigning a ticket changes its responsible Agent. It does not create a new ticket or change the ticket's identifier.

### AI-Assisted Responses

ResolveAI provides AI-assisted response suggestions to help Agents prepare customer communications.

AI-generated responses are suggestions and are not sent automatically.

Agents must:

- Review the generated response.
- Verify that the response addresses the customer's issue.
- Edit the response if necessary.
- Approve the response before sending it to the customer.

The Agent remains responsible for the accuracy and appropriateness of the final response.

## Accessing and Navigating the Tickets Module

### Accessing the Tickets Module

The Tickets module provides access to customer support requests and the tools required to manage them.

To access the Tickets module:

1. Sign in to ResolveAI using your account credentials.
2. Locate the main navigation menu.
3. Select **Tickets**.
4. The Tickets page displays the tickets available to your account based on your role and permissions.

### Understanding the Tickets Page

The Tickets page provides an overview of support requests and allows users to locate and manage individual tickets.

The page may include the following elements:

| Element | Description |
|---|---|
| Ticket list | Displays the tickets available to the current user. |
| Search | Helps locate tickets using available search criteria. |
| Filters | Helps narrow the ticket list based on ticket attributes. |
| Ticket details | Displays information about a selected ticket. |
| Create Ticket | Allows authorized users to create a ticket manually. |

The available elements and actions may vary depending on the user's role and permissions.

### Understanding the Ticket List

The ticket list provides a consolidated view of support requests.

Users can review ticket information to identify requests that require attention.

The ticket list may display the following information:

- Ticket ID
- Subject
- Customer
- Assignee
- Status
- Priority
- Created date

Select a ticket to view its details and access the available management actions.

### Searching for Tickets

Use the search functionality to locate a specific ticket.

To search for a ticket:

1. Navigate to the Tickets module.
2. Locate the search field.
3. Enter the available ticket identifier or search term.
4. Review the matching results.
5. Select the required ticket to open its details.

### Filtering Tickets

Filters help users narrow the ticket list and find requests that match specific criteria.

Depending on the available functionality, tickets may be filtered using attributes such as:

- Status
- Priority
- Assignee
- Created date

To filter tickets:

1. Navigate to the Tickets module.
2. Open the available filter options.
3. Select the required filter criteria.
4. Apply the filters.
5. Review the resulting ticket list.

### Viewing Ticket Details

To view an individual ticket:

1. Navigate to the Tickets module.
2. Locate the required ticket using the search or filtering options.
3. Select the ticket.
4. Review the information displayed in the ticket details view.

The ticket details view provides information about the customer request, its current status, assigned Agent, priority, and other available ticket attributes.

### Role-Based Access

The tickets available to a user depend on their assigned role and permissions.

- **Administrators:** Can access and manage tickets across the organization.
- **Managers:** Can view tickets and manage assignments and priorities.
- **Agents:** Can access tickets assigned to them and perform permitted ticket-management activities.

If an expected ticket or action is unavailable, verify your account permissions with your ResolveAI administrator.