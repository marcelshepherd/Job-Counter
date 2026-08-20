let saveEl = document.getElementById("save-el")
let countEl = document.getElementById("count-el")
let count = 0

function increment() {
    count += 1
    countEl.textContent = count
    posthog.capture("increment")
}

function save() {
    let countStr = count + " - "
    saveEl.textContent += countStr
    posthog.capture("save", { count: count })
    countEl.textContent = 0
    count = 0
}
