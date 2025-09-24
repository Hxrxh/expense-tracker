document.addEventListener("DOMContentLoaded", async () => {
  try {
    const res = await axios.get("http://localhost:3000/expense");
    for (let i = 0; i < res.data.length; i++) {
      displayExpenseOnScreen(res.data[i]);
    }
  } catch (err) {
    console.log(err);
  }
});

async function handleFormSubmit(event) {
  try {
    event.preventDefault();
    console.log("handle form subnmit called");
    const expenseDetails = {
      amount: event.target.amount.value,
      desc: event.target.desc.value,
      category: event.target.category.value,
    };
    const response = await axios.post(
      "http://localhost:3000/expense",
      expenseDetails
    );
    console.log(response);
    displayExpenseOnScreen(response.data);
    event.target.reset();
  } catch (err) {
    console.log(err);
  }
}

function displayExpenseOnScreen(expenseDetails) {
  const expenseLi = document.createElement("li");
  expenseLi.dataset.id = expenseDetails.id;
  const textSpan = document.createElement("span");
  textSpan.textContent = `${expenseDetails.amount} - ${expenseDetails.desc} - ${expenseDetails.category}`;
  expenseLi.appendChild(textSpan);

  const deleteBtn = document.createElement("button");
  deleteBtn.appendChild(document.createTextNode("Delete"));
  expenseLi.appendChild(deleteBtn);

  const editBtn = document.createElement("button");
  editBtn.appendChild(document.createTextNode("Edit"));
  expenseLi.appendChild(editBtn);

  const expenseList = document.querySelector("ul");
  expenseList.appendChild(expenseLi);

  deleteBtn.addEventListener("click", () => {
    deleteExpenseData(expenseDetails.id, expenseLi);
  });

  editBtn.addEventListener("click", () => {
    editExpenseData(expenseDetails, expenseLi);
  });
}
async function editExpenseData(expenseDetails, expenseLi) {
  try {
    document.querySelector("#amount").value = expenseDetails.amount;
    document.querySelector("#desc").value = expenseDetails.desc;
    document.querySelector("#category").value = expenseDetails.category;

    const form = document.querySelector("form");
    form.onsubmit = async (e) => {
      e.preventDefault();

      const updatedExpenseDetails = {
        amount: document.querySelector("#amount").value,
        desc: document.querySelector("#desc").value,
        category: document.querySelector("#category").value,
      };

      await axios.put(
        `http://localhost:3000/expense/${expenseDetails.id}`,
        updatedExpenseDetails
      );
      const textSpan = expenseLi.querySelector("span");
      textSpan.textContent = `${updatedExpenseDetails.amount} - ${updatedExpenseDetails.desc} - ${updatedExpenseDetails.category}`;
      form.reset();
    };
  } catch (error) {
    console.log(error);
  }
}

async function deleteExpenseData(id, li) {
  try {
    console.log("deleteExpenseData called.");
    await axios.delete(`http://localhost:3000/expense/${id}`);

    li.remove();
  } catch (err) {
    console.log(err);
  }
}
// Do not touch code below
module.exports = handleFormSubmit;
