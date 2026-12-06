import os as _os
_src = _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), "..", "haematology/07-vte-thrombophilia.py")
exec(compile(open(_src).read(), _src, "exec"))
T.slug = "vte"
