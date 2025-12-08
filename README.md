# Construction Site UI

A responsive, and feature-rich frontend application built with Angular. This application provides the user interface for managing construction site operations, including dashboards, machinery management, expenses reports, and member management. It communicates with a dedicated .NET backend API to handle all data and business logic. 

---

> 🔩 **Backend API:** This frontend is designed to work with its dedicated .NET API. You can find the backend repository here:
> **[Construction Site Backend API](https://github.com/Sagar-BCS/Construction_Site_BackEnd)**

---

> **This site currently live on (https://buildcore.in/)**
> 
> You can view Instruction folder for how to uses this site.


## ✨ Features

- **Role-Based UI:** The user interface dynamically adapts to the logged-in user's role, showing only the relevant components and data.
- **Dynamic Dashboards:** Provides at-a-glance information about site status, work schedules, and attendance.
- **Machinery Management:** A complete module for adding, viewing, and managing the machinery.
- **Expense Management:** Users can submit expense reports, including file uploads for receipts, through an modal based interface.
- **Member Management:** A secure section for Admins to view, add, and edit user details and site assignments.
- **Responsive Design:** Built with Bootstrap to ensure a seamless experience on both desktop and mobile devices.
- **Lazy Loading:** Feature modules are lazy-loaded to improve initial application performance.

## 🛠️ Tech Stack

- **Framework:** Angular 19
- **State Management:** RxJS for reactive data streams.
- **UI Framework:** Bootstrap 5 & NG-Bootstrap for modals and components.
- **Language:** TypeScript
- **Styling:** CSS / SCSS

## 🚀 Getting Started

This section guides you through setting up and running the project locally.

### Prerequisites

- [Node.js](https://nodejs.org/)
- [Angular CLI 19](https://v19.angular.dev/tools/cli)
- A running instance of the **[backend API](https://github.com/Sagar-BCS/Construction_Site_BackEnd)**.

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/[Your-GitHub-Username]/[Your-Frontend-Repo-Name].git
    cd [Your-Frontend-Repo-Name]
    ```

2.  **Install dependencies:**
    This command will download all the required packages defined in `package.json`.
    ```bash
    npm install
    ```

3.  **Configure the API Endpoint:**
    The application needs to know the URL of the backend API. 
    -   Open the file `src\environments\environment.development.ts`.
    -   Update the `apiUrl` and `noApiUrl` variable to point to your locally running backend instance (usually `https://localhost:7123`).


4.  **Run the development server:**
    ```bash
    ng serve
    ```
    Navigate to `http://localhost:4200/`. The app will automatically reload if you change any of the source files.

## 📂 Project Structure

The project follows the standard Angular CLI structure and is organized by feature modules for scalability and maintainability.
