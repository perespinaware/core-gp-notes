from kit import *
import os as _os
_src = _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), "..", "ent/02-ear-infections-wax.py")
exec(compile(open(_src).read(), _src, "exec"))
T.slug = "ent-infections"
