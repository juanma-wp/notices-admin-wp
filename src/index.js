import { useCommand } from '@wordpress/commands';
import { useDispatch } from '@wordpress/data';
import { store as noticesStore } from '@wordpress/notices';
import { __ } from '@wordpress/i18n';
import { createRoot } from '@wordpress/element';
import { postList } from "@wordpress/icons";
import domReady from '@wordpress/dom-ready';
import Notices from "./components/Notices";

import "./styles.css";

const NoticeCommand = () => {
	const { createSuccessNotice } = useDispatch( noticesStore );

	useCommand({
    name: "notices-showcase/show-notice",
    label: __("Show Sample Notice", "notices-showcase"),
    icon: postList,
    callback: () => {
      createSuccessNotice(
        __(
          "Hello! This notice works on both the admin dashboard and block editor.",
          "notices-showcase"
        ),
        {
          type: "snackbar",
          isDismissible: true,
          explicitDismiss: true,
        }
      );
    },
  });

	return null;
};

domReady(() => {
  const container = document.createElement("div");
  container.id = "notices-showcase-commands";
  document.body.appendChild(container);
  createRoot(container).render(
    <>
      <NoticeCommand />
      <Notices />
    </>
  );
});