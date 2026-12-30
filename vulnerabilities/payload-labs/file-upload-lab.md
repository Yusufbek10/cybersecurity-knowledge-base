# File Upload Issues — Lab

## What it is

Upload handling allows dangerous files, storage abuse, XSS, or overwrite.

## Lab setup

DVWA file upload (low) or Juice Shop upload features locally. Upload only harmless test files.

## Benign canary tests (lab only)

`lab.txt with canary text`
`test.html with benign text (lab only)`
`image with wrong extension (lab only)`

Use these only against the lab target above. Replace hosts/parameters with your lab values.

## Steps

1. Upload a normal text/image lab file.
2. Observe storage path, URL, content type.
3. Test extension/content-type handling with harmless files.
4. Check whether uploaded HTML/SVG is served inline from app origin.
5. Verify overwrite/rename behavior in lab only.

## What secure behavior looks like

- Input is treated as data, not code/query/path/URL instruction.
- Other users' objects remain inaccessible.
- Errors are generic.
- Logs show the attempt without leaking secrets.

## Detection ideas

Executable/script uploads, HTML served inline, predictable filenames, antivirus alerts, unexpected file paths.

## Fix

Allowlist extensions/MIME, randomize names, store outside web root, serve with safe content type/disposition, scan, enforce size limits, separate domain for user content.

## References

- OWASP File Upload Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html
