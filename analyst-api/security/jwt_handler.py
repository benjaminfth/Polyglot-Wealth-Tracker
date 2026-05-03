from jose import jwt
from jose.exceptions import JWTError

from fastapi import (
    HTTPException,
    Depends,
)

from fastapi.security import (
    HTTPBearer,
    HTTPAuthorizationCredentials,
)

SECRET_KEY = "bhe723B8SZdgf43678tgwe3t76ttT6T6KY7TVRvhjwdG&ydjhRU3"

ALGORITHM = "HS256"

ISSUER = "WealthApp"

AUDIENCE = "WealthAppUsers"

security = HTTPBearer()


def verify_token(
    credentials: HTTPAuthorizationCredentials =
    Depends(security)
):

    token = credentials.credentials

    try:

        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM],
            issuer=ISSUER,
            audience=AUDIENCE,
        )

        return payload

    except JWTError as e:

        print("JWT ERROR:")
        print(str(e))

        raise HTTPException(
            status_code=401,
            detail="Invalid token"
        )