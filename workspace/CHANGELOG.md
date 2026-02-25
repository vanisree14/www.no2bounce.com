<instructions>
## 🚨 MANDATORY: CHANGELOG TRACKING 🚨

You MUST maintain this file to track your work across messages. This is NON-NEGOTIABLE.

---

## INSTRUCTIONS

- **MAX 5 lines** per entry - be concise but informative
- **Include file paths** of key files modified or discovered
- **Note patterns/conventions** found in the codebase
- **Sort entries by date** in DESCENDING order (most recent first)
- If this file gets corrupted, messy, or unsorted -> re-create it. 
- CRITICAL: Updating this file at the END of EVERY response is MANDATORY.
- CRITICAL: Keep this file under 300 lines. You are allowed to summarize, change the format, delete entries, etc., in order to keep it under the limit.

</instructions>

<changelog>
<!-- NEXT_ENTRY_HERE -->

## 2026-02-24 - Fixed duplicate const declaration in ResourcesDropdown
- Removed duplicate `const resourceItems = [` line in src/sections/Navbar/components/ResourcesDropdown.tsx
- Fixed SyntaxError: Unexpected token at line 14

## 2026-02-24 - Fixed react-router-dom context error
- Wrapped App with BrowserRouter in src/index.tsx
- Fixed "Cannot destructure property 'basename' of 'React.useContext(...)' as it is null" error
- Link components now have proper Router context

## 2026-02-24 - Updated NavbarLogo component with React Router Link
- Modified src/sections/Navbar/components/NavbarLogo.tsx to use Link instead of <a>
- Used write_to_file operation after replace_in_file failed due to className mismatch

## 2026-02-24 - Updated package.json with react-router-dom
- Updated package.json to include react-router-dom ^6.22.0
- Used write_to_file operation after replace_in_file failed
- Ran npm install to update dependencies

</changelog>
