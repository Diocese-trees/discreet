# Sync key D I S C R E E T files in-place to Google Drive
# Usage: npm run sync:drive

$ErrorActionPreference = "Stop"

$files = @(
  @{ Id = "1poNKkQzGD9bgdTLul4ttDD_3VydadIT3"; Path = "README.md" },
  @{ Id = "1z7qtwMaVCFc53AUBsu4Q7bAhdN5G_nfX"; Path = "index.html" },
  @{ Id = "18fW5Om3yIfVdX0U4rNfH3tLgzD7KDJl1"; Path = "package.json" },
  @{ Id = "1QAw0RDy0LLzfqHU0amfjMVDUzBZ_6p_F"; Path = "package-lock.json" },
  @{ Id = "1VqczedPKDOLjaboAdjqnd1Y9E2uDmFWS"; Path = "docs/CHANGE_TRACKER.md" },
  @{ Id = "1nLF0V9gVw8wfjjrP1L-qiZKXGsmB4G2H"; Path = "dormant.md" },
  @{ Id = "15lAOCP4xFX_68uh9Nh_F4pVcdENI29Gn"; Path = "docs/BRAND_KIT.md" },
  @{ Id = "1whLP02xB7nBIDxKVPQh5pcrZmyGH59VP"; Path = "docs/BRAND_PERSONALITY.md" },
  @{ Id = "15UE8ELbZkgiXS9CbiAiNX-Ks67v1s1Mz"; Path = "docs/BACKEND_SETUP_RESEND_NEON.md" }
)

foreach ($f in $files) {
  if (Test-Path $f.Path) {
    Write-Host "Updating $($f.Path)..."
    gdrive mutate update $f.Id $f.Path
  }
}
Write-Host "Drive sync complete."
