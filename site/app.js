const routes = [
  {
    name: "North Zone",
    status: "Ready",
    update: "Vehicles cleared for dispatch."
  },
  {
    name: "East Zone",
    status: "Delayed",
    update: "Loading is taking longer than planned."
  },
  {
    name: "South Zone",
    status: "Suspended",
    update: "Route temporarily on hold."
  }
];

const filter = document.getElementById("status-filter");
const routeList = document.getElementById("route-list");
const emptyState = document.getElementById("empty-state");

function renderRoutes() {
  const selected = filter.value;

  const filtered = routes.filter(route =>
    selected === "All" || route.status === selected
  );

  routeList.innerHTML = "";

  filtered.forEach(route => {
    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = route.name;

    const statusCell = document.createElement("td");
    const badge = document.createElement("span");
    badge.className = "badge " + route.status.toLowerCase();
    badge.textContent = route.status;
    statusCell.appendChild(badge);

    const updateCell = document.createElement("td");
    updateCell.textContent = route.update;

    row.append(nameCell, statusCell, updateCell);
    routeList.appendChild(row);
  });

  emptyState.hidden = filtered.length !== 0;
}

filter.addEventListener("change", renderRoutes);
renderRoutes();

const form = document.getElementById("dispatch-form");
const routeInput = document.getElementById("route");
const issueInput = document.getElementById("issue");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const route = routeInput.value;
  const issue = issueInput.value.trim();

  const routeError = document.getElementById("route-error");
  const issueError = document.getElementById("issue-error");
  const message = document.getElementById("form-message");

  routeError.textContent = "";
  issueError.textContent = "";
  message.textContent = "";

  let valid = true;

  if (!route) {
    routeError.textContent = "Please select a route.";
    valid = false;
  }

  if (issue.length < 10 || issue.length > 120) {
    issueError.textContent =
      "Issue summary must contain 10-120 characters.";
    valid = false;
  }

  if (valid) {
    message.textContent =
      `Demo report accepted for ${route}.`;
  }
});