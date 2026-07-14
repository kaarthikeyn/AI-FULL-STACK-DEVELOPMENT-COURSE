# Even Number Filter Ai Log

# My Code

const a=[12,7,4,7,9,3,2,8,6,7,21];
const number=[];
for (let i=0;i<=a.length;i++){
    if(a[i]%2===0){
        number.push(
            a[i]
        )
    }
}
console.log("Even Numbers:", number);
console.log("Length of Even Numbers:", number.length);
Check this Code

Show more

Identified loop boundary error and verified correct output
Identified loop boundary error and verified correct output
Your code works and produces the correct output, but there's a subtle bug worth fixing.

# The bug: i<=a.length should be i<a.length.

Since a.length is 11 (valid indices 0–10), your loop runs through i=11 too, where a[11] is undefined. It happens not to break anything here because undefined % 2 evaluates to NaN, and NaN === 0 is false — so nothing gets pushed. But this is a classic off-by-one error, and in other situations (e.g., checking a[i] === undefined or using == loosely) it can cause real bugs. Always use < when looping with .length.

# Fixed Corrected version:

javascript
const a = [12, 7, 4, 7, 9, 3, 2, 8, 6, 7, 21];
const number = [];

for (let i = 0; i < a.length; i++) {
    if (a[i] % 2 === 0) {
        number.push(a[i]);
    }
}

console.log("Even Numbers:", number);
console.log("Length of Even Numbers:", number.length);

# Output:

Even Numbers: [12, 4, 2, 8, 6]
Length of Even Numbers: 5
A cleaner, more idiomatic way (good to know for interviews — filter is a common "show me you know array methods" ask):

# Better Use this For an Interview

javascript
const a = [12, 7, 4, 7, 9, 3, 2, 8, 6, 7, 21];
const number = a.filter(n => n % 2 === 0);

console.log("Even Numbers:", number);
console.log("Length of Even Numbers:", number.length);
Since you're prepping for the Accenture interview, it's worth being comfortable explaining both approaches — the for loop shows you understand indexing and iteration control, while filter shows fluency with modern array methods, which interviewers often like to see.



Claude is AI and can make mistakes. Please double-check responses.
