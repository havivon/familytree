<div dir="rtl">

# בונה אילן היוחסין

עמוד אחד, `index.html`, לבניית אילן יוחסין בעברית ולייצוא שלו כפוסטר, ספר משפחה או קובץ נתונים. פותחים בדפדפן, בלי התקנה ובלי אינטרנט.

המידע נשמר רק בדפדפן שבו עובדים. ניקוי נתוני הדפדפן מוחק אותו, לכן כדאי להוריד מדי פעם גיבוי: ייצוא, "גיבוי מלא".

באתר החי נספרות כניסות באופן אנונימי (`stats.js` מ־Havivons-apps), בלי שום פרט מהאילן. בקובץ שנפתח מהמחשב ובקבצים המיוצאים אין מונה.

- [סקר שוק ובדיקת דרישות](docs/market-research.md)
- בדיקות (דורשות Playwright): `for t in tests/*.js; do LC_ALL=C.UTF-8 node $t; done`

הגופנים Assistant ו־Frank Ruhl Libre מוטמעים בקובץ, ברישיון SIL Open Font License.

</div>

## English

האתר זמין גם באנגלית, משמאל לימין: כפתור English בראש העמוד או בתפריט, או הקישור <https://havivon.github.io/familytree/en/>.

כל הטקסטים עוברים דרך `_('טקסט בעברית')`, והתרגום נמצא במילון `EN_D` בתחילת הסקריפט שב־`index.html`. טקסט חדש צריך להיכנס גם למילון, ו־`tests/lang.test.js` נכשל אם נשארה עברית במסך האנגלי.

The site is also available in English (left to right). Use the English button in the header or menu, or the link above.
