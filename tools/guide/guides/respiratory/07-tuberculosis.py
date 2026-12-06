# Same content as Infectious Diseases topic 12 (one source, so the two guides never disagree).
import os as _os
_src = _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), "..", "infection", "12-tuberculosis.py")
exec(compile(open(_src).read(), _src, "exec"))
T.slug = "tuberculosis"
