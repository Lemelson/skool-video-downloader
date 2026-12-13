"""Shared helper for turning remote (untrusted) text into safe file names.

Mirrors safeName() in safe_paths.js so videos and notes land in the same folders.
"""
import re


def safe_name(n, max_len: int = 120) -> str:
    s = str(n or "Untitled")
    s = re.sub(r"[\\/:\x00]", "-", s)
    s = re.sub(r'[?*"<>|]', "", s)
    s = re.sub(r"[\x00-\x1f\x7f]", "", s)
    s = re.sub(r"\s+", " ", s).strip()
    s = re.sub(r"[. ]+$", "", s)
    if not s or re.fullmatch(r"\.+", s):
        s = "Untitled"
    s = s[:max_len]
    s = re.sub(r"[. ]+$", "", s)
    return s or "Untitled"


def safe_title(n, max_len: int = 180) -> str:
    """Section and video-title names, kept compatible with earlier downloads.

    The original script mapped ":" to the lookalike "꞉" and kept everything
    else, so existing files keep their names. On top of that this removes
    path separators, NUL and control characters, and never returns "." or "..".
    """
    s = str(n or "")
    s = s.replace("/", "-").replace("\\", "-").replace(":", "꞉")
    s = re.sub(r"[\x00-\x1f\x7f]", "", s).strip()
    if re.fullmatch(r"\.+", s):
        s = "Untitled"
    return s[:max_len].rstrip(" .") if len(s) > max_len else s
