import os as _os
_src = _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), "..", "urgentcare/05-tloc-seizures.py")
exec(compile(open(_src).read(), _src, "exec"))
T.slug = "syncope"
