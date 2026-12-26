"""Run with python3 -m unittest discover -s tests. No network or packages required."""

import re
import shutil
import subprocess
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PLATFORMS = {
    "codex": ("AGENTS.md", ".agents/skills", "$"),
    "claude": ("CLAUDE.md", ".claude/skills", "/"),
}


def links(path):
    return re.findall(r"\]\(([^\s():#]+\.md)\)", path.read_text(encoding="utf-8"))


class ProgressiveDisclosure(unittest.TestCase):
    def test_indexes_and_references(self):
        names = {}
        for platform, (rules, _, prefix) in PLATFORMS.items():
            folder = ROOT / "Skills" / platform
            index = folder / "NMT-INDEX.md"
            self.assertIn(index.relative_to(ROOT).as_posix(), links(ROOT / rules))
            entries = sorted(folder.glob("nmt-*/SKILL.md"))
            self.assertTrue(entries)
            names[platform] = [entry.parent.name for entry in entries]
            self.assertCountEqual(links(index), [f"{n}/SKILL.md" for n in names[platform]])
            for entry in entries:
                with self.subTest(entry=entry):
                    name = entry.parent.name
                    meta = entry.read_text(encoding="utf-8").split("---", 2)[1]
                    self.assertIn(f"name: {name}\n", meta)
                    desc = re.search(r"^description: (.+)$", meta, re.M)[1]
                    self.assertIn(f"[`{prefix}{name}`]({name}/SKILL.md) — {desc}",
                                  index.read_text(encoding="utf-8"))
                    refs = list((entry.parent / "references").glob("*.md"))
                    targets = {entry.parent / link for link in links(entry)}
                    self.assertFalse(set(refs) - targets, "Unlisted reference")
                    for file in [entry, *refs]:
                        for link in links(file):
                            self.assertTrue((file.parent / link).is_file(), (file, link))
                            self.assertFalse(link.endswith("/SKILL.md"), "Cross-skill preload")
        self.assertEqual(names["claude"], names["codex"])

    def check_install(self, command):
        with tempfile.TemporaryDirectory() as project:
            target = Path(project)
            for rules, dest, _ in PLATFORMS.values():
                (target / rules).write_text("Existing rules\n", encoding="utf-8")
                other = target / dest / "another-skill"
                other.mkdir(parents=True)
                (other / "SKILL.md").write_text("Keep me", encoding="utf-8")
            for run in range(2):
                subprocess.run([*command, project], cwd=ROOT, check=True,
                               stdout=subprocess.DEVNULL)
                for platform, (rules, dest, _) in PLATFORMS.items():
                    installed = target / dest
                    text = (target / rules).read_text(encoding="utf-8")
                    self.assertTrue(text.startswith("Existing rules\n"))
                    self.assertEqual(text.count("NMT-INDEX.md"), 1)
                    self.assertIn(f"./{dest}/NMT-INDEX.md", text)
                    self.assertEqual((installed / "another-skill/SKILL.md").read_bytes(), b"Keep me")
                    source = ROOT / "Skills" / platform
                    for file in source.rglob("*.md"):
                        copy = installed / file.relative_to(source)
                        self.assertEqual(file.read_bytes(), copy.read_bytes(), copy)
                    if run == 0:
                        (installed / "NMT-INDEX.md").unlink()

    @unittest.skipUnless(shutil.which("bash"), "Bash unavailable")
    def test_bash(self):
        self.check_install(["bash", "install.sh", "--keep-clone", "--target"])

    @unittest.skipUnless(shutil.which("pwsh"), "PowerShell unavailable")
    def test_powershell(self):
        self.check_install(["pwsh", "-NoProfile", "-NonInteractive", "-File",
                            "install.ps1", "-KeepClone", "-Target"])


if __name__ == "__main__":
    unittest.main()
