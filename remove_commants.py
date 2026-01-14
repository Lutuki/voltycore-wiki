import re
import os

def remove_comments(text):
    def replacer(match):
        s = match.group(0)
        if s.startswith('/') or s.startswith('<'):
            return ""  # remove comment
        else:
            return s   # keep string/char
    
    # Pattern to capture comments and strings
    pattern = re.compile(
        r'<!--[\s\S]*?-->|/\*[\s\S]*?\*/|//[^\n]*|"(?:\\.|[^\\"])*"|\'(?:\\.|[^\\\'])*\'',
        re.MULTILINE
    )
    return re.sub(pattern, replacer, text)

# Exclusions
EXCLUDED_FILES = {
    "pom.xml",
    "proguard.conf",
    "progruard.conf", 
    "todo.md",
    "remove_commants.py"
}
EXCLUDED_DIRS = {
    "resources",
    ".git",
    ".idea",
    "target",
    ".vscode",
    "node_modules"
}

# Base path: Project Root (one level up from web/)
base_path = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

print(f"Starting cleanup in: {base_path}")

count = 0
for root, dirs, files in os.walk(base_path):
    # Modify dirs in-place to skip excluded directories
    dirs[:] = [d for d in dirs if d not in EXCLUDED_DIRS]
    
    for f in files:
        if f in EXCLUDED_FILES:
            print(f"Skipping excluded file: {f}")
            continue
            
        full_path = os.path.join(root, f)
        
        try:
            with open(full_path, 'r', encoding='utf-8') as fin:
                content = fin.read()
            
            # Simple check for binary files
            if '\0' in content:
                continue

            new_content = remove_comments(content)
            
            if new_content != content:
                with open(full_path, 'w', encoding='utf-8') as fout:
                    fout.write(new_content)
                print(f"Processed {f}")
                count += 1
                
        except UnicodeDecodeError:
            pass # Skip binary/non-utf8
        except Exception as e:
            print(f"Error processing {f}: {e}")

print(f"Finished. Processed {count} files.")
