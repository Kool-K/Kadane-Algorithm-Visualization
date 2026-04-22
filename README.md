# 🚀 Kadane's Algorithm Visualizer

A sleek, interactive, and highly visual web application designed to help you *actually understand* **Kadane's Algorithm** (Maximum Subarray Sum) without tearing your hair out! 

Built with love (and pure Vanilla HTML/CSS/JS) for a [takeUforward](https://takeuforward.org/) inspired aesthetic. ❤️🖤

## 🧠 What is Kadane's Algorithm?

Ever had an array of numbers and wondered, *"What's the absolute largest sum I can get from a contiguous chunk of these numbers?"* That's the **Maximum Subarray Sum** problem!

Kadane's Algorithm solves this in brilliant **O(N)** time by simply keeping a running tally (`current_sum`) and remembering the best score so far (`max_sum`). 
The golden rule? **If your `current_sum` drops below zero, ditch it!** A negative sum is just dead weight pulling you down. 📉

## ✨ Features

- **🎨 Premium Dark Theme**: Styled with a beautiful dark mode and vibrant crimson accents to match the famous TUF (takeUforward) aesthetic.
- **🎮 Fully Interactive**: Don't just watch my array—enter your own comma-separated list of numbers and see how the algorithm handles your curveballs.
- **🐢 YouTube-Style Speed Control 🐇**: Adjust the animation speed in real-time! Use the dropdown to slow it down to `0.25x` if you're learning, or crank it up to `2x` if you're in a hurry. 
- **👨‍💻 Live Code Highlighting**: A bouncing arrow (`↑`) tracks the array, while the code snippet on the right highlights the exact line of JavaScript currently executing.
- **💬 Explanatory Status Panels**: The app literally talks to you! It tells you exactly when (and why) the `max_sum` updates, and throws up a flashy red warning when the `current_sum` goes negative and resets.

## 🛠️ Tech Stack

- **HTML5** (Structural skeleton)
- **CSS3** (Flexbox, CSS Grid, custom properties, and smooth animations—*zero gradients, pure solid colors!*)
- **Vanilla JavaScript** (DOM manipulation, async/await logic, and state management)

*No frameworks, no dependencies, no npm installs. Just pure code!*

## 🚀 How to Run

Since it's built with Vanilla web technologies, running it is as easy as pie:

1. Clone this repository to your local machine.
2. Open the folder.
3. Double-click on `index.html` to open it in your favorite browser.
4. Enjoy the magic! ✨

*(It's also fully ready to be hosted on GitHub Pages!)*

## 🤝 Contributing

Found a bug? Have a cool idea to make the animation even cuter? Feel free to fork the repository, make your changes, and submit a Pull Request!

---

**Built by [Kool-K](https://github.com/Kool-K)** ✌️
