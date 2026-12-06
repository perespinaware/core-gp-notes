from kit import *
import os as _os
_src = _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), "..", "dermatology/24-childhood-rashes-head-lice.py")
exec(compile(open(_src).read(), _src, "exec"))
T.slug = "rashes-kawasaki"
