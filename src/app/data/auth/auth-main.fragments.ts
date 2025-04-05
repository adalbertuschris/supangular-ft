import { ApiError, Context } from '@x-model/jmodel';
import { AUTH_REPOSITORY } from './auth.repository';
import { AUTH_STORE } from './auth.store';
import { UserContext } from '@auth';

export async function checkAuth(this: Context): Promise<void> {
  const store = this.inject(AUTH_STORE);
  const authRepository = this.inject(AUTH_REPOSITORY);

  const { data } = await authRepository.getSession();

  if (data?.session) {
    store.userAuthenticated(data.session);
  } else {
    store.userNotAuthenticated();
  }
}

export async function signInViaLoginLink(this: Context, email: string): Promise<void> {
  const store = this.inject(AUTH_STORE);
  const authRepository = this.inject(AUTH_REPOSITORY);

  const { error } = await authRepository.signInViaLoginLink(email);

  if (!error) {
    store.loginLinkSent();
  } else {
    store.signInFailure();
  }
}

export async function loadUserContext(this: Context, userId: string): Promise<void> {
  const store = this.inject(AUTH_STORE);
  const authRepository = this.inject(AUTH_REPOSITORY);

  store.loadUserContext();
  const { data, error } = await authRepository.getUserContext(userId);

  if (!error) {
    store.loadUserContextSuccess(data);
  } else {
    store.loadUserContextFailure();
  }
}

export function reloadUserContext(this: Context): void {
  const store = this.inject(AUTH_STORE);

  const userContext: UserContext = store.refs.userContext.$value;

  if (userContext) {
    const userId = userContext.id;
    this.execute(loadUserContext, userId);
  }
}

export async function signOut(this: Context): Promise<{ error: ApiError }> {
  const store = this.inject(AUTH_STORE);
  const authRepository = this.inject(AUTH_REPOSITORY);

  const { error } = await authRepository.signOut();

  if (!error) store.signOutSuccess();

  return { error };
}

// TODO REDO
export async function init(this: Context): Promise<void> {
  const { refs } = this.inject(AUTH_STORE);
  let isLoadingUserContext = false;

  refs.userContextLoad.$(async (value): Promise<void> => {
    if (value && !isLoadingUserContext) {
      const userId = refs.userId.$value;
      isLoadingUserContext = true;

      await this.execute(loadUserContext, userId);
      isLoadingUserContext = false;
    }
  });
}
