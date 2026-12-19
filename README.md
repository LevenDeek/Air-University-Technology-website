# Air University — Creative Technology Department Website

A responsive static website built with **HTML, CSS and vanilla JavaScript only**. No React, Vite, Node.js, build tools or external JavaScript libraries are required.

## Files

- `index.html` — page structure and content
- `style.css` — responsive styling, CSS artwork and animations
- `script.js` — mobile navigation, scroll effects and admission form validation

## Run locally

1. Extract the project folder.
2. Double-click `index.html` or right-click it and choose **Open with → Google Chrome**.
3. You can also open the folder in VS Code and use the Live Server extension if you have it installed. Live Server is optional.

## Upload to your existing GitHub repository

Copy `index.html`, `style.css` and `script.js` into the root of your existing local repository folder. Also copy `README.md` if you want these instructions in the repository. Then run:

```powershell
git status
git add index.html style.css script.js README.md
git commit -m "Add responsive HTML CSS JavaScript website"
git push -u origin main
```

If Git reports that a merge is still in progress, do not reset or force-push. Run `git status` and finish the pending merge first.

## Before submitting your class project

- Replace the sample pathway titles and descriptions with the department's official academic program details.
- Replace the four sample faculty labels with the correct names, designations and photographs.
- The assignment asks for four faculty roles: Dean, Head of Department, favourite faculty member and class advisor.
- The admission form contains exactly five fields: full name, email address, mobile number, academic program and inquiry description.
- The form performs browser-side validation only. It does not send inquiries to Air University or save them to a database.

## Dependencies

The site uses only local HTML, CSS and vanilla JavaScript. It has no external libraries, image assets, fonts or build dependencies and can run offline.
