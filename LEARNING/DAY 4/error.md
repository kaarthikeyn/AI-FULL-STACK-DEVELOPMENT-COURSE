PS C:\Users\HP\OneDrive\AI FULL STACK DEVELOPMENT> node function.js
node:internal/modules/cjs/loader:1520
  throw err;
  ^

Error: Cannot find module 'C:\Users\HP\OneDrive\AI FULL STACK DEVELOPMENT\function.js'
    at Module._resolveFilename (node:internal/modules/cjs/loader:1517:15)
    at wrapResolveFilename (node:internal/modules/cjs/loader:1071:27)
    at defaultResolveImplForCJSLoading (node:internal/modules/cjs/loader:1095:10)
    at resolveForCJSWithHooks (node:internal/modules/cjs/loader:1122:12)
    at Module._load (node:internal/modules/cjs/loader:1294:5)
    at wrapModuleLoad (node:internal/modules/cjs/loader:255:19)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
    at node:internal/main/run_main_module:33:47 {
  code: 'MODULE_NOT_FOUND',
  requireStack: []
}

Node.js v24.18.0
PS C:\Users\HP\OneDrive\AI FULL STACK DEVELOPMENT> cd .\LEARNING\
PS C:\Users\HP\OneDrive\AI FULL STACK DEVELOPMENT\LEARNING> dir


    Directory: C:\Users\HP\OneDrive\AI FULL STACK DEVELOPMENT\LEARNING


Mode                 LastWriteTime         Length Name                                                                                                          
----                 -------------         ------ ----                                                                                                          
da---l        02-07-2026     12:51                DAY 1                                                                                                         
da---l        03-07-2026     16:53                DAY 2                                                                                                         
da---l        04-07-2026     10:03                DAY 4                                                                                                         
da---l        02-07-2026     12:44                MD FILES                                                                                                      


PS C:\Users\HP\OneDrive\AI FULL STACK DEVELOPMENT\LEARNING> cd '.\DAY 4\'
PS C:\Users\HP\OneDrive\AI FULL STACK DEVELOPMENT\LEARNING\DAY 4> node function.js
C:\Users\HP\OneDrive\AI FULL STACK DEVELOPMENT\LEARNING\DAY 4\function.js:4
console.log(square(n));
        ^

ReferenceError: square is not defined
    at Object.<anonymous> (C:\Users\HP\OneDrive\AI FULL STACK DEVELOPMENT\LEARNING\DAY 4\function.js:4:9)
    at Module._compile (node:internal/modules/cjs/loader:1871:14)
    at Object..js (node:internal/modules/cjs/loader:2002:10)
    at Module.load (node:internal/modules/cjs/loader:1594:32)
    at Module._load (node:internal/modules/cjs/loader:1396:12)
    at wrapModuleLoad (node:internal/modules/cjs/loader:255:19)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
    at node:internal/main/run_main_module:33:47

Node.js v24.18.0
PS C:\Users\HP\OneDrive\AI FULL STACK DEVELOPMENT\LEARNING\DAY 4> node function.js
C:\Users\HP\OneDrive\AI FULL STACK DEVELOPMENT\LEARNING\DAY 4\function.js:4
console.log(square(n));
        ^

ReferenceError: square is not defined
    at Object.<anonymous> (C:\Users\HP\OneDrive\AI FULL STACK DEVELOPMENT\LEARNING\DAY 4\function.js:4:9)
    at Module._compile (node:internal/modules/cjs/loader:1871:14)
    at Object..js (node:internal/modules/cjs/loader:2002:10)
    at Module.load (node:internal/modules/cjs/loader:1594:32)
    at Module._load (node:internal/modules/cjs/loader:1396:12)
    at wrapModuleLoad (node:internal/modules/cjs/loader:255:19)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
    at node:internal/main/run_main_module:33:47

Node.js v24.18.0
PS C:\Users\HP\OneDrive\AI FULL STACK DEVELOPMENT\LEARNING\DAY 4> node function.js
C:\Users\HP\OneDrive\AI FULL STACK DEVELOPMENT\LEARNING\DAY 4\function.js:4
console.log(square(n));
                   ^

ReferenceError: n is not defined
    at Object.<anonymous> (C:\Users\HP\OneDrive\AI FULL STACK DEVELOPMENT\LEARNING\DAY 4\function.js:4:20)
    at Module._compile (node:internal/modules/cjs/loader:1871:14)
    at Object..js (node:internal/modules/cjs/loader:2002:10)
    at Module.load (node:internal/modules/cjs/loader:1594:32)
    at Module._load (node:internal/modules/cjs/loader:1396:12)
    at wrapModuleLoad (node:internal/modules/cjs/loader:255:19)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
    at node:internal/main/run_main_module:33:47

Node.js v24.18.0
PS C:\Users\HP\OneDrive\AI FULL STACK DEVELOPMENT\LEARNING\DAY 4> node function.js
25
C:\Users\HP\OneDrive\AI FULL STACK DEVELOPMENT\LEARNING\DAY 4\function.js:9
confirm.log(great(name, timeOfDay));
^

ReferenceError: confirm is not defined
    at Object.<anonymous> (C:\Users\HP\OneDrive\AI FULL STACK DEVELOPMENT\LEARNING\DAY 4\function.js:9:1)
    at Module._compile (node:internal/modules/cjs/loader:1871:14)
    at Object..js (node:internal/modules/cjs/loader:2002:10)
    at Module.load (node:internal/modules/cjs/loader:1594:32)
    at Module._load (node:internal/modules/cjs/loader:1396:12)
    at wrapModuleLoad (node:internal/modules/cjs/loader:255:19)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
    at node:internal/main/run_main_module:33:47

Node.js v24.18.0
PS C:\Users\HP\OneDrive\AI FULL STACK DEVELOPMENT\LEARNING\DAY 4> node function.js
25
Good ${timrOfDay}, ${name}!}
PS C:\Users\HP\OneDrive\AI FULL STACK DEVELOPMENT\LEARNING\DAY 4> node function.js
25
C:\Users\HP\OneDrive\AI FULL STACK DEVELOPMENT\LEARNING\DAY 4\function.js:7
    return `Good ${timrOfDay}, ${name}!}`
                   ^

ReferenceError: timrOfDay is not defined
    at great (C:\Users\HP\OneDrive\AI FULL STACK DEVELOPMENT\LEARNING\DAY 4\function.js:7:20)
    at Object.<anonymous> (C:\Users\HP\OneDrive\AI FULL STACK DEVELOPMENT\LEARNING\DAY 4\function.js:9:13)
    at Module._compile (node:internal/modules/cjs/loader:1871:14)
    at Object..js (node:internal/modules/cjs/loader:2002:10)
    at Module.load (node:internal/modules/cjs/loader:1594:32)
    at Module._load (node:internal/modules/cjs/loader:1396:12)
    at wrapModuleLoad (node:internal/modules/cjs/loader:255:19)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
    at node:internal/main/run_main_module:33:47

Node.js v24.18.0
PS C:\Users\HP\OneDrive\AI FULL STACK DEVELOPMENT\LEARNING\DAY 4> node function.js
25
Good Morning, karthi!}
PS C:\Users\HP\OneDrive\AI FULL STACK DEVELOPMENT\LEARNING\DAY 4> node function.js
25
Good Morning, karthi!
PS C:\Users\HP\OneDrive\AI FULL STACK DEVELOPMENT\LEARNING\DAY 4> 