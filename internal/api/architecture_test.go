package api

import (
	"go/parser"
	"go/token"
	"os"
	"strconv"
	"strings"
	"testing"
)

func TestAPIKeepsSQLInHistory(t *testing.T) {
	entries, err := os.ReadDir(".")
	if err != nil {
		t.Fatal(err)
	}

	// Check production files for every build target. Tests can use SQL to set up fixtures.
	files := token.NewFileSet()
	for _, entry := range entries {
		name := entry.Name()
		if entry.IsDir() || strings.HasPrefix(name, ".") || strings.HasPrefix(name, "_") ||
			!strings.HasSuffix(name, ".go") || strings.HasSuffix(name, "_test.go") {
			continue
		}
		file, err := parser.ParseFile(files, name, nil, parser.ImportsOnly)
		if err != nil {
			t.Fatal(err)
		}
		for _, spec := range file.Imports {
			path, err := strconv.Unquote(spec.Path.Value)
			if err != nil {
				t.Fatalf("%s: invalid import path: %v", files.Position(spec.Pos()), err)
			}
			for _, sqlPackage := range []string{"database/sql", "modernc.org/sqlite"} {
				if path == sqlPackage || strings.HasPrefix(path, sqlPackage+"/") {
					t.Errorf("%s: production API imports %q; keep SQL access in internal/history", files.Position(spec.Pos()), path)
				}
			}
		}
	}
}
