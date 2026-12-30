# Aspirant Notes Hub

A static website for government job aspirants. Students can choose a track, browse note cards, and download a PDF from each card.

## Tracks

- West Bengal State Govt
- Central Govt
- Banking Jobs
- PSU Jobs

## Open the site

From this folder, start any static file server and open the local address in a browser.

Example with PowerShell:

```powershell
$root = (Get-Location).Path
$listener = [System.Net.HttpListener]::new()
$listener.Prefixes.Add("http://localhost:8080/")
$listener.Start()
Write-Host "Serving $root at http://localhost:8080/"
while ($listener.IsListening) {
  $context = $listener.GetContext()
  $path = [Uri]::UnescapeDataString($context.Request.Url.LocalPath.TrimStart("/"))
  if ([string]::IsNullOrWhiteSpace($path)) { $path = "index.html" }
  $file = Join-Path $root $path
  if (Test-Path $file -PathType Leaf) {
    $bytes = [IO.File]::ReadAllBytes($file)
    $ext = [IO.Path]::GetExtension($file).ToLowerInvariant()
    $context.Response.ContentType = switch ($ext) {
      ".html" { "text/html; charset=utf-8" }
      ".css" { "text/css; charset=utf-8" }
      ".js" { "application/javascript; charset=utf-8" }
      ".pdf" { "application/pdf" }
      ".svg" { "image/svg+xml" }
      default { "application/octet-stream" }
    }
    $context.Response.OutputStream.Write($bytes, 0, $bytes.Length)
  } else {
    $context.Response.StatusCode = 404
  }
  $context.Response.Close()
}
```

You can also open `index.html` directly in a browser.

## Replace sample notes

Each download button points to its own PDF path in `js/notes-data.js`.

1. Put your real PDF in the matching folder under `notes/`.
2. Keep the same file name, or update the `file` value for that note.
3. Edit titles, summaries, and subjects in `js/notes-data.js` as needed.

The PDFs currently in `notes/` are sample placeholders so the download buttons work immediately.
