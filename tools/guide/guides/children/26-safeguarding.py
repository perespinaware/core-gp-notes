from kit import *
import os as _os
_src = _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), "..", "mentalhealth/17-abuse-safeguarding.py")
exec(compile(open(_src).read(), _src, "exec"))
T.slug = "child-safeguarding-abuse"
