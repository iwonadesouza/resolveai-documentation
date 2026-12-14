

# Ticket Management Guide

**Document ID:** DOC-004  
**Version:** 1.0  
**Last updated:** December 2026  
**Audience:** Administrators, Support Managers, Support Agents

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

![ResolveAI Tickets page showing the ticket list, search field, and filters](images/tickets-list.png)

*Figure 1. The Tickets page displays available support tickets and provides search and filtering options.*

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

![ResolveAI Ticket Details page showing ticket information, conversation history, and AI Response Assistant](images/ticket-details.png)

*Figure 2. The Ticket Details page displays ticket information, conversation history, and available management tools.*

### Viewing Conversation History

The Conversation History section in the ticket details view displays the messages associated with a support request.

Each message includes:

- **Sender:** The name of the person who sent the message.
- **Role:** Identifies the sender as a Customer or Agent.
- **Timestamp:** The date and time when the message was recorded.
- **Message:** The content of the conversation entry.

The message count indicates the number of messages in the conversation.

To view a ticket's conversation history:

1. Navigate to the Tickets module.
2. Locate and select the required ticket.
3. Open the ticket details view.
4. Scroll to the Conversation History section.
5. Review the messages associated with the ticket.

### Replying to a Customer

Agents can add replies to a ticket through the reply composer in the ticket details view.

To send a reply:

1. Open the required ticket.
2. Review the existing conversation history.
3. Locate the **Write a reply** field.
4. Enter your response.
5. Select **Send Reply**.
6. Verify that the new message appears in the Conversation History section.

After a reply is added:

- The assigned Agent's name appears as the sender.
- The message is identified with the Agent role.
- A timestamp is recorded.
- The conversation message count is updated.

**Note:** The reply field cannot be submitted without a message. In the current prototype, new replies are stored in browser memory and are not retained after the page is refreshed.


### Role-Based Access

The tickets available to a user depend on their assigned role and permissions.

- **Administrators:** Can access and manage tickets across the organization.
- **Managers:** Can view tickets and manage assignments and priorities.
- **Agents:** Can access tickets assigned to them and perform permitted ticket-management activities.

If an expected ticket or action is unavailable, verify your account permissions with your ResolveAI administrator.

### Assigning and Reassigning Tickets

Ticket assignment identifies the Agent responsible for investigating and resolving a customer support request.

Administrators and Managers can assign tickets to an Agent or reassign tickets when responsibilities need to change.

To assign a ticket:

1. Navigate to the Tickets module.
2. Select the ticket that requires assignment.
3. Locate the **Manage Ticket** section.
4. Open the **Assignee** dropdown.
5. Select the Agent responsible for handling the ticket.
6. Select **Save Changes**.
7. Verify that the Current Assignee field displays the selected Agent.

To reassign a ticket:

1. Open the ticket that needs to be reassigned.
2. Locate the **Manage Ticket** section.
3. Open the **Assignee** dropdown.
4. Select a different Agent.
5. Select **Save Changes**.
6. Verify that the assignment has been updated.

Reassigning a ticket changes the Agent responsible for handling the request. It does not create a new ticket or change the ticket identifier.

**Note:** In the current prototype, assignment changes are maintained in browser memory and are not retained after a page refresh.

### Updating Ticket Priority and Status

Agents and other authorized users can update ticket priority and status to reflect the urgency of a support request and its current progress.

#### Updating Ticket Priority

To update a ticket's priority:

1. Navigate to the Tickets module.
2. Select the ticket that requires an update.
3. Locate the **Manage Ticket** section.
4. Open the **Priority** dropdown.
5. Select the appropriate priority level:
   - Low
   - Medium
   - High
   - Urgent
6. Select **Save Changes**.
7. Verify that the updated priority is displayed in the ticket details.

Review the impact and urgency of the customer's issue before changing its priority.

#### Updating Ticket Status

To update a ticket's status:

1. Navigate to the Tickets module.
2. Select the ticket that requires an update.
3. Locate the **Manage Ticket** section.
4. Open the **Status** dropdown.
5. Select the appropriate status:
   - Open
   - In Progress
   - Pending
   - Resolved
6. Select **Save Changes**.
7. Verify that the updated status is displayed in the ticket details.

Select the status that accurately represents the current stage of the support request.

**Important:** Once a ticket reaches the Resolved status, its status cannot be changed. The Status dropdown is disabled for resolved tickets. If a customer reports a new issue after resolution, create a new ticket.

**Note:** In the current prototype, priority and status changes are maintained in browser memory and are not retained after a page refresh.

### Resolving Tickets

Resolve a ticket when the customer's issue has been addressed and no further action is required.

Before resolving a ticket, ensure that:

- The customer's issue has been investigated.
- The required solution or guidance has been provided.
- The response has been communicated to the customer.
- No additional information or action is pending.

#### Resolving a Ticket

To resolve a ticket:

1. Navigate to the Tickets module.
2. Locate and select the ticket.
3. Review the ticket details and conversation history.
4. Confirm that the customer's issue has been addressed.
5. Locate the **Manage Ticket** section.
6. Open the **Status** dropdown.
7. Select **Resolved**.
8. Select **Save Changes**.
9. Verify that the ticket displays the Resolved status.

#### Restrictions on Resolved Tickets

Once a ticket has been marked as Resolved:

- Its status cannot be changed.
- The Status dropdown is disabled.
- The ticket cannot be reopened.
- A new ticket must be created if the customer reports a different issue after resolution.

**Important:** Verify that the issue has been addressed before resolving a ticket. Resolved tickets cannot be reopened in ResolveAI.

**Note:** In the current prototype, ticket resolution is demonstrated through the status-management interface. Changes are maintained in browser memory and are not retained after a page refresh.

## Current Prototype Limitations

The current ResolveAI prototype demonstrates selected ticket-management workflows using sample data and frontend functionality.

The following capabilities are not fully implemented:

- **Ticket creation:** The Create Ticket button displays a placeholder notification. A functional ticket creation form is not available.
- **Customer submissions:** The customer-facing ticket submission workflow is not implemented.
- **Role-based access:** Authentication and role-based permissions are not implemented.
- **AI integration:** The AI Response Assistant uses predefined sample content. It does not connect to a live AI service.
- **Data persistence:** Ticket updates, assignments, and conversation replies are maintained in browser memory and are not retained after a page refresh.
- **Customer responses:** The prototype does not include a customer-facing reply interface or automatic ticket status updates based on customer responses.

These limitations apply to the portfolio demonstration and do not necessarily represent the intended capabilities of the fictional ResolveAI product.