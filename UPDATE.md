# Portfolio mein naya project kaise daalein

**Share karne wala link** — [himanshupandey2001.github.io](https://himanshupandey2001.github.io/)

## Bina HTML ya CSS likhe

1. [Project editor kholo](https://himanshupandey2001.github.io/editor.html). Har update se pehle fresh page kholo, taaki latest project list mile.
2. **Add a new project** choose karo. Purani entry badalni ho to dropdown mein uska naam chuno.
3. Project ka naam, category, short description aur tools likho. Data flow mein 2–4 steps comma se alag karo. Result, actual tests aur limitation apne words mein daalo. Public source aur demo links optional hain. Pehle signed-out window mein verify karo. Private repo ka link blank rakho.
4. **Prepare update** dabao, phir **Copy JSON**. Ismein sabhi projects hain. Naya project sabse pehle dikhega.
5. **Open GitHub editor** par click karo. GitHub par apne authorized account se sign in karo. File editor ke andar click karke Windows par **Ctrl+A**, phir **Ctrl+V** karo. Mac par **Cmd+A**, phir **Cmd+V**. Paste karne se pehle confirm karo ki file `docs/projects.json` hai.
6. Preview changes dekho. Agar koi purani entry galti se gayab hui hai, commit mat karo. Editor refresh karke latest list lo. Sab sahi ho to **Commit changes** karo. Review chahiye to new branch aur PR use karo. Website par changes publishing branch tak pahunchne ke baad hi aayenge.
7. [Actions](https://github.com/HimanshuPandey2001/himanshupandey2001.github.io/actions) mein portfolio check aur Pages deployment dekho. Publish hone ke baad private browser window mein site kholo, project card try karo aur **Copy link** se usi project ko share karo.

## Ek example ka format

- **Name** · Apne real project ka naam likho.
- **Description** · Kaunsa problem solve hota hai aur visitor kya inspect kar sakta hai?
- **Tools** · Python, SQL, SQLite
- **Data flow** · CSV, Validate, Aggregate, Report
- **Recorded result** · Apni actual run ka result likho, saath mein data synthetic hai ya public ye batao.
- **Checks** · Kaunsa test chalaya aur kya observe hua?
- **Limitations** · Kaunsi service simulate hui ya kaunsa case abhi test nahi kiya?

Form website ka password nahi maangta. Public JSON mein secrets, personal records, private links aur customer data kabhi paste mat karo. Anyone can open the form, lekin GitHub write access ke bina koi site publish nahi kar sakta.

## Jo automatic hai aur jo alag se badlega

- Naya project add karne par card, filter, shareable detail link aur default artwork ban jaate hain. Existing entry edit karne se uska link stable rehta hai.
- Custom interactive lab ke liye `docs/site.js` mein alag function add karna hota hai. Form sirf project details update karta hai.
- [PDF](https://himanshupandey2001.github.io/highlights.pdf) ek static snapshot hai. Naye PDF ko `docs/highlights.pdf` par replace karo. README aur social preview bhi independent hain.
- Agar site update na dikhe, pehle Actions mein latest build dekho. JSON invalid hai to pichhli working list se naya corrective commit karo. Git history rewrite karne ki zaroorat nahi hai.
